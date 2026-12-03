/* Optional collaboration panel. Existing drawing, audio and exports remain local. */
(() => {
  'use strict';
  const t = (key, vars = {}) => window.ThinkFreelyI18n?.t(key, vars) ?? key.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
  const roomPath = role => {
    const url = new URL(location.href); url.search = ''; url.hash = '';
    url.searchParams.set('rooms', role);
    const language = document.documentElement.lang;
    if (language && language !== 'en') url.searchParams.set('lang', language);
    return url.href;
  };
  // Entry selection controls visibility; the server still requires the owner's key.
  const requestedEntry = new URLSearchParams(location.search).get('rooms');
  const roomEntry = requestedEntry === 'host' ? 'host' : 'join';
  const make = (tag, text = '', attrs = {}) => {
    const node = document.createElement(tag); node.textContent = text;
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  };
  const button = (text, fn) => { const b = make('button', text, {type: 'button'}); b.onclick = fn; return b; };
  const field = (text, input) => {
    const box = make('div', '', {class: 'field'}); box.append(make('label', text, {for: input.id}), input); return box;
  };
  const input = (id, type = 'text', max) => { const n = make('input', '', {id, type}); if (max) n.maxLength = max; return n; };
  let base = '';
  try {
    const u = new URL(window.THINK_FREELY_ROOMS?.apiBase || '');
    const local = ['127.0.0.1', 'localhost'].includes(location.hostname) && u.origin === location.origin && u.protocol === 'http:';
    if ((u.protocol === 'https:' || local) && !u.username && !u.password && u.pathname === '/' && !u.search && !u.hash) base = u.origin;
  } catch {}
  const css = make('style');
  css.textContent = '.shared-room{margin-block:14px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--paper);display:grid;gap:14px;min-width:0}.shared-room input:not([type=checkbox]),.shared-room select{width:100%;min-height:44px;padding:9px;border:1px solid var(--line);border-radius:9px;background:var(--paper)}.shared-room h3{font-size:1.1rem;margin:0}.shared-room p{white-space:pre-wrap;overflow-wrap:anywhere}.room-start{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px}.room-start form,.room-compose{display:grid;gap:10px}.room-board{display:grid;gap:12px}.room-post{padding:14px;border:1px solid var(--line);border-radius:12px;min-width:0}.room-post img{display:block;max-width:100%;height:auto;margin-block:10px}.room-replies{margin:12px 0 0 14px;display:grid;gap:10px}.room-reply{padding-left:12px;border-left:2px solid var(--line)}.room-meta{font-size:.875rem;color:var(--sub);margin-bottom:6px}.room-code{font-size:1.5rem;letter-spacing:.08em;overflow-wrap:anywhere}.room-own-note{border-left:3px solid var(--accent);padding-left:12px}.shared-room textarea{min-height:100px}.room-status{min-height:1.5em}.room-compose{scroll-margin-top:12px}.room-warning{font-size:.875rem;color:var(--sub)}@media print{.shared-room{display:none!important}}';
  document.head.append(css);
  let session = null, snapshot = null, revision = null, parent = null, busy = false, pendingId = null, timer = null, refreshing = false, generation = 0, ended = false;
  const panel = make('section', '', {id: 'sharedRoomPanel', class: 'shared-room', hidden: '', 'aria-label': 'Shared room'});
  const title = make('h2', roomEntry === 'host' ? 'My room controls' : 'Join an invited room', {tabindex: '-1'});
  const toggle = button('', () => {
    panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) { title.focus(); panel.scrollIntoView({block: 'start'}); if (session) refresh(); }
  });
  toggle.id = 'sharedRoomToggle'; toggle.setAttribute('aria-controls', panel.id); toggle.setAttribute('aria-expanded', 'false');
  const decorateEntry = (control, role) => {
    const label = role === 'host' ? 'Host a room' : 'Join a room';
    control.textContent = ''; control.setAttribute('aria-label', label); control.title = label;
    control.style.minWidth = '44px';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [name, value] of Object.entries({viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false'})) svg.setAttribute(name, value);
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', role === 'host' ? 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5ZM12 14v3' : 'M14 7a5 5 0 1 0 0 6h3v3h3v-3h2V7h-8ZM7 10h.01');
    svg.append(path); control.append(svg);
  };
  decorateEntry(toggle, roomEntry);
  const otherRole = roomEntry === 'host' ? 'join' : 'host';
  const otherEntry = button('', () => {
    window.open(roomPath(otherRole), '_blank', 'noopener,noreferrer');
  });
  decorateEntry(otherEntry, otherRole);
  otherEntry.title += ' (new tab)';
  otherEntry.setAttribute('aria-label', otherEntry.title);
  otherEntry.id = 'otherRoomEntry';
  document.querySelector('.toptools').append(...(roomEntry === 'host' ? [toggle, otherEntry] : [otherEntry, toggle]));
  document.querySelector('.layout').after(panel);
  const closePanel = button('Hide shared room', () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); });
  panel.append(title, make('p', roomEntry === 'host' ? 'Personal room controls. Keep your host key to yourself. Invite participants with the guest link and room code only.' : 'Enter the room code shared by your host. You do not need a host key.'), closePanel);
  const status = make('p', '', {class: 'room-status', role: 'status', 'aria-live': 'polite', 'data-ui-preserve': ''});
  let currentStatus = null;
  const refreshStatus = () => { if (currentStatus) status.textContent = t(...currentStatus); };
  const say = (key, vars = {}) => { currentStatus = [key, vars]; refreshStatus(); };
  if (!base) {
    panel.append(make('p', 'Shared rooms are not connected. You can still use all individual drawing, writing, recording and export tools.'));
    return;
  }
  const setup = make('div', '', {class: 'room-start'});
  const joinForm = make('form'), createForm = make('form');
  const code = input('roomJoinCode', 'text', 17); code.autocomplete = 'off'; code.spellcheck = false;
  code.setAttribute('autocapitalize', 'characters'); code.setAttribute('aria-describedby', 'roomCodeHint');
  const join = make('button', 'Join room', {type: 'submit', class: 'primary'});
  joinForm.append(make('h3', 'Join with a code'), field('Room code', code), make('p', 'Enter the 12-character code shared by your host.', {id: 'roomCodeHint', class: 'muted'}), join);
  const topic = input('roomTopic', 'text', 300), hostKey = input('roomHostKey', 'password', 200);
  hostKey.autocomplete = 'off';
  const format = make('select', '', {id: 'roomFormat'});
  format.append(new Option('Shared creations', 'gallery'), new Option('Silent debate', 'silent'));
  const presets = make('select', '', {id: 'roomTopicPreset'}); presets.append(new Option('Write your own topic', ''));
  const presetTopics = new Map((window.THINK_FREELY_TOPICS || []).map(p => [p.id, p]));
  for (const p of presetTopics.values()) presets.append(new Option(p.title, p.id));
  presets.onchange = () => {
    const selection = presetTopics.get(presets.value);
    if (selection) { topic.value = t(selection.statement); format.value = 'silent'; }
  };
  const moderated = input('roomModerated', 'checkbox'); moderated.checked = true;
  const moderationLabel = make('label', '', {class: 'check', for: moderated.id}); moderationLabel.append(moderated, document.createTextNode('Approve contributions before sharing'));
  const create = make('button', 'Create room', {type: 'submit', class: 'primary'});
  const planB = make('a', 'Explore silent debate topics in Plan B', {href: 'https://www.yanalearning.cz/lessons/talk-it-through/?mode=silent', target: '_blank', rel: 'noopener noreferrer'});
  createForm.append(make('h3', 'Host a room'), field('Room format', format), field('Topic from Plan B (optional)', presets), field('Topic or question', topic), moderationLabel, make('p', 'Turn approval off for a live written discussion. Participants can then see each other’s contributions immediately.', {class: 'muted'}), field('Private host access key', hostKey), make('p', 'Only the host needs this key. Participants join with the room code.', {class: 'muted'}), create, planB);
  setup.append(roomEntry === 'host' ? createForm : joinForm);
  const live = make('section', '', {hidden: ''}), topicHeading = make('h3', '', {'data-ui-preserve':''}), info = make('p', '', {class: 'muted', 'data-ui-preserve': ''});
  const codeDisplay = make('p', '', {class: 'room-code'}), hostControls = make('div', '', {class: 'actions'});
  const refreshButton = button('Refresh room', () => refresh(true));
  const copyCode = button('Copy guest invitation', async () => {
    const link = roomPath('join'), code = displayCode(session.code);
    const invitation = link + '\n' + t('Room code: {code}', {code});
    try { await navigator.clipboard.writeText(invitation); say('Guest link and room code copied. Your host key is not included.'); }
    catch { say('Guest link: {link}{line}Room code: {code}', {link, line:'\n', code}); }
  });
  const pauseButton = button('Pause contributions', () => mutate('pause', {paused: !snapshot?.paused}));
  const closeRoom = button('Close room', async () => {
    if (!confirm(t('Close this shared room? Its active contents will be removed. Export first if you want to keep a copy.'))) return;
    await mutate('close', {});
  });
  const exportRoom = button('Export room as HTML', () => exportBoard());
  const leave = button('Leave room on this device', () => {
    if (busy) { say('Please wait for the current request to finish.'); return; }
    if (session?.role === 'host' && !confirm(t('Leave your host controls? Keep this tab open if you still need to moderate or close the room. The room will expire automatically.'))) return;
    endSession(); say('Left the room. Your personal workspace is unchanged.');
  });
  hostControls.append(copyCode, pauseButton, exportRoom, closeRoom);
  const roomActions = make('div', '', {class: 'actions'}); roomActions.append(refreshButton, leave);
  live.append(topicHeading, codeDisplay, info, hostControls, roomActions, make('p', 'Rooms last up to two hours. Keep this tab open to retain your access. Export what you want to keep before leaving; provider backups may remain after expiry.', {class: 'room-warning'}));
  const instructions = make('p'); live.append(instructions);
  const compose = make('form', '', {class: 'room-compose'});
  let replyTarget = null;
  const replyNote = make('p', 'New contribution', {'data-ui-preserve': ''}), text = make('textarea', '', {id: 'roomContribution', maxlength: '3000'});
  const imageSelected = input('roomShareCanvas', 'checkbox');
  const imageLabel = make('label', '', {class: 'check', for: imageSelected.id}); imageLabel.append(imageSelected, document.createTextNode('Include a picture of my current canvas'));
  const imageDescription = input('roomImageDescription', 'text', 500);
  const descriptionField = field('Describe the shared picture', imageDescription); descriptionField.hidden = true;
  imageSelected.onchange = () => { descriptionField.hidden = !imageSelected.checked; if (imageSelected.checked && !imageDescription.value) imageDescription.value = document.getElementById('visualNote')?.value.slice(0,500) || ''; };
  const copyWriting = button('Use my workspace text', () => { text.value = document.getElementById('story')?.value.slice(0,3000) || ''; text.focus(); });
  const cancelReply = button('Start a new contribution', () => setReply(null)); cancelReply.hidden = true;
  const send = make('button', 'Share with room', {type: 'submit', class: 'primary'});
  const starters = make('details'); starters.append(make('summary', 'Optional sentence starters'));
  const starterChoices = make('div', '', {class: 'actions'});
  for (const phrase of ['I think… because…', 'What makes you think…?', 'I see it differently because…', 'Your idea makes me wonder…', 'I still think… because…', 'I have changed my mind because…']) starterChoices.append(button(phrase, () => { text.setRangeText(t(phrase), text.selectionStart, text.selectionEnd, 'end'); text.focus(); }));
  starters.append(starterChoices);
  compose.append(replyNote, field('Your words (optional with a picture)', text), imageLabel, descriptionField, copyWriting, starters, cancelReply, send, make('p', 'Only this text and the picture you select are sent. Audio, editable project files and your other notes stay on this device.', {class: 'muted'}));
  const privateNote = make('details', '', {class: 'room-own-note'}), reflection = make('textarea', '', {id: 'roomReflection', maxlength: '6000'});
  privateNote.append(make('summary', 'A moment to reconsider (optional)'), make('p', 'What do you still think? What changed, and why? This note stays on your device.'), field('My private thinking note', reflection), button('Save my thinking note', () => downloadFile(new Blob([reflection.value], {type: 'text/plain;charset=utf-8'}), 'my-thinking-note.txt')));
  const boardTitle = make('h3', 'Shared ideas'), board = make('div', '', {class: 'room-board', 'aria-label': 'Shared contributions'});
  live.append(compose, privateNote, boardTitle, board); panel.append(setup, live, status);
  const displayCode = value => value.match(/.{1,4}/g).join('-');
  const knownRoomErrors = new Set([
    'Room creation is not configured.', 'Host access key required.', 'Please try creating the room again.',
    'Check the room code.', 'Choose a topic (up to 300 characters).', 'Choose a room format.', 'Choose how contributions appear.',
    'Host access required.', 'Room code already used.', 'Join the room first.', 'Room closed or expired.', 'The host has paused this room.',
    'Room participant limit reached.', 'Please wait a moment before posting again.', 'Use a short text or a small JPEG picture.',
    'Add a short description of the picture.', 'Silent debate uses written contributions.', 'Room contribution limit reached.',
    'This contribution is not available to reply to.', 'This discussion is unavailable.', 'Only the host can do this.',
    'Contribution unavailable.', 'Approve the original contribution first.', 'Contribution too large.'
  ]);
  const roomError = (key, status) => Object.assign(new Error(key), {roomMessage: key, status});
  const showError = e => say(e?.roomMessage || 'Room request failed.');
  async function api(path, method = 'GET', body, credential = session?.token) {
    let response;
    try { response = await fetch(base + path, {method, credentials: 'omit', referrerPolicy: 'no-referrer', headers: {...(credential ? {Authorization: 'Bearer ' + credential} : {}), ...(method === 'POST' ? {'Content-Type': 'application/json'} : {})}, ...(method === 'POST' ? {body: JSON.stringify(body || {})} : {}), signal: AbortSignal.timeout(15000)}); }
    catch { throw roomError('Cannot reach the room. Your unsent contribution is still here. Try again when connected.'); }
    let data;
    try { data = await response.json(); } catch { throw roomError('Room request failed.', response.status); }
    if (!response.ok) throw roomError(knownRoomErrors.has(data?.error) ? data.error : 'Room request failed.', response.status);
    return data;
  }
  const path = action => '/api/rooms/' + session.code + '/' + action;
  async function start(result) {
    generation++; ended = false; session = result; revision = null; snapshot = null; parent = null; pendingId = null;
    setup.hidden = true; live.hidden = false; setReply(null);
    await refresh(true); schedule();
  }
  createForm.onsubmit = async event => {
    event.preventDefault(); if (busy) return; busy = true; create.disabled = true;
    const key = hostKey.value; hostKey.value = '';
    try { const result = await api('/api/rooms', 'POST', {topic: topic.value, mode: format.value, moderated: moderated.checked}, key); await start(result); say('Room created. Share its code with your group.'); }
    catch (e) { showError(e); } finally { busy = false; create.disabled = false; }
  };
  joinForm.onsubmit = async event => {
    event.preventDefault(); if (busy) return;
    const value = code.value.toUpperCase().replace(/[\s-]/g,'');
    if (!/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{12}$/.test(value)) { say('Check the 12-character room code.'); code.focus(); return; }
    busy = true; join.disabled = true;
    try { await start(await api('/api/rooms/' + value + '/join', 'POST', {}, null)); say('Joined the room.'); }
    catch (e) { showError(e); } finally { busy = false; join.disabled = false; }
  };
  function endSession() {
    generation++; clearTimeout(timer); session = null; snapshot = null; revision = null; pendingId = null; parent = null; replyTarget = null;
    setup.hidden = false; live.hidden = true; board.replaceChildren(); text.value = ''; reflection.value = ''; imageSelected.checked = false; descriptionField.hidden = true; imageDescription.value = ''; code.value = ''; (roomEntry === 'host' ? topic : code).focus();
  }
  const localAlias = alias => {
    if (alias === 'Host') return t('Room host');
    const participant = /^Participant (\d+)$/.exec(alias || '');
    return participant ? t('Participant {number}', {number: participant[1]}) : (alias || '');
  };
  function renderReply() {
    replyNote.textContent = replyTarget ? t('Replying to {alias}: {excerpt}', {
      alias: localAlias(replyTarget.alias), excerpt: (replyTarget.text || replyTarget.description || '').slice(0,140)
    }) : t('New contribution');
  }
  function setReply(post) {
    parent = post?.id || null; pendingId = null; replyTarget = post;
    renderReply();
    cancelReply.hidden = !post;
    if (post) { compose.scrollIntoView({block:'start'}); text.focus(); }
  }
  async function refresh(manual = false) {
    if (!session || refreshing) return;
    refreshing = true; const current = generation;
    try {
      const result = await api(path('view') + (revision === null ? '' : '?since=' + revision));
      if (current !== generation || !session) return;
      session.role = result.role;
      if (!result.unchanged) {
        const focusKey = panel.contains(document.activeElement) ? document.activeElement.dataset.roomAction : null;
        snapshot = result; revision = result.revision; render();
        if (focusKey) [...board.querySelectorAll('[data-room-action]')].find(n => n.dataset.roomAction === focusKey)?.focus({preventScroll: true});
      }
      if (manual) say('Room refreshed.');
    } catch (e) {
      if (current !== generation) return;
      showError(e);
      if (e.status === 404) { ended = true; send.disabled = true; pauseButton.disabled = true; closeRoom.disabled = true; clearTimeout(timer); }
    } finally { refreshing = false; }
  }
  function schedule() {
    clearTimeout(timer);
    if (!session || ended) return;
    timer = setTimeout(async () => { if (!document.hidden && !panel.hidden) await refresh(); if (session) schedule(); }, 6000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && session && !panel.hidden) refresh(); });
  async function mutate(action, body) {
    if (!session || busy) return;
    busy = true;
    try { await api(path(action), 'POST', body); if (action === 'close') { endSession(); say('Room closed. Your personal workspace is unchanged.'); } else await refresh(); }
    catch (e) { showError(e); } finally { busy = false; }
  }
  async function canvasPicture() {
    const canvas = document.getElementById('canvas'), scaled = document.createElement('canvas');
    const ratio = Math.min(1, 600 / canvas.width, 600 / canvas.height); scaled.width = Math.round(canvas.width * ratio); scaled.height = Math.round(canvas.height * ratio);
    const context = scaled.getContext('2d'); context.fillStyle = '#fff'; context.fillRect(0,0,scaled.width,scaled.height); context.drawImage(canvas,0,0,scaled.width,scaled.height);
    for (const quality of [.7,.5,.3]) { const result = scaled.toDataURL('image/jpeg', quality); if (result.length <= 95000) return result; }
    throw roomError('This picture is too detailed to share. Try a smaller or simpler canvas. Your original is unchanged.');
  }
  for (const control of [text, imageSelected, imageDescription]) control.addEventListener('input', () => { pendingId = null; });
  compose.onsubmit = async event => {
    event.preventDefault(); if (!session || busy || snapshot?.paused) return;
    busy = true; send.disabled = true;
    // Freeze selected content while the explicit share is in flight.
    const controls = [text, imageSelected, imageDescription, copyWriting, cancelReply, ...starterChoices.querySelectorAll('button')]; controls.forEach(n => n.disabled = true);
    try {
      const image = imageSelected.checked && snapshot.mode !== 'silent' ? await canvasPicture() : '';
      pendingId ||= crypto.randomUUID();
      const result = await api(path('post'), 'POST', {id: pendingId, parent, text: text.value, image, description: imageDescription.value});
      text.value = ''; imageSelected.checked = false; descriptionField.hidden = true; imageDescription.value = ''; setReply(null);
      await refresh(); say(result.approved ? 'Shared with the room.' : 'Sent for host approval. You can see your pending contribution below.'); text.focus();
    } catch (e) { showError(e); } finally { busy = false; send.disabled = ended || !!snapshot?.paused; controls.forEach(n => n.disabled = false); }
  };
  function postNode(post, reply = false) {
    const node = make('article', '', {class: reply ? 'room-reply' : 'room-post'});
    node.append(make('p', [localAlias(post.alias), ...(post.mine ? [t('You')] : []), ...(!post.approved ? [t('Awaiting approval')] : [])].join(' · '), {class: 'room-meta', 'data-ui-preserve': ''}));
    if (post.image) node.append(make('img', '', {src: post.image, alt: post.description, loading: 'lazy', 'data-ui-preserve': ''}));
    if (post.text) node.append(make('p', post.text, {'data-ui-preserve': ''}));
    const actions = make('div', '', {class: 'actions'});
    const respond = button(t('Reply to {alias}', {alias: localAlias(post.alias)}), () => setReply(post)); respond.setAttribute('data-ui-preserve', ''); respond.dataset.roomAction = 'reply-' + post.id;
    respond.disabled = snapshot.paused || (!post.approved && session.role !== 'host'); actions.append(respond);
    if (session.role === 'host') {
      for (const action of (post.approved ? ['remove'] : ['approve','remove'])) {
        const b = button(action === 'approve' ? 'Approve contribution' : (reply ? 'Remove reply' : 'Remove contribution and replies'), async () => {
          if (action === 'remove' && !confirm(t(reply ? 'Remove this reply?' : 'Remove this contribution and its replies?'))) return;
          await mutate('moderate', {id: post.id, action});
          if (action === 'remove') boardTitle.focus();
        }); b.dataset.roomAction = action + '-' + post.id; actions.append(b);
      }
    }
    node.append(actions); return node;
  }
  boardTitle.tabIndex = -1;
  function render(languageOnly = false) {
    topicHeading.textContent = snapshot.topic;
    codeDisplay.textContent = displayCode(session.code); hostControls.hidden = session.role !== 'host';
    const time = new Intl.DateTimeFormat(document.documentElement.lang || 'en', {hour:'numeric', minute:'2-digit'}).format(new Date(snapshot.expires));
    info.textContent = [
      t(snapshot.mode === 'silent' ? 'Silent debate' : 'Shared creations'), localAlias(snapshot.alias),
      t(snapshot.paused ? 'Contributions paused' : snapshot.moderated ? 'Host approval on' : 'Contributions appear immediately'),
      t('Ends at {time}', {time})
    ].join(' · ');
    if (!languageOnly) { pauseButton.disabled = false; closeRoom.disabled = false; }
    pauseButton.textContent = snapshot.paused ? 'Resume contributions' : 'Pause contributions';
    instructions.textContent = snapshot.mode === 'silent' ? 'Write your view and a reason. Read another view, then reply with a question, a reason or a respectful challenge. You may reconsider your view; agreement is optional.' : 'Choose what you want to share. Read or interpret another creation and add a question, a connection or a continuation.';
    imageLabel.hidden = snapshot.mode === 'silent'; if (snapshot.mode === 'silent') { imageSelected.checked = false; descriptionField.hidden = true; }
    if (!languageOnly) send.disabled = ended || snapshot.paused;
    board.replaceChildren();
    if (parent && !snapshot.posts.some(p => p.id === parent)) setReply(null);
    for (const post of snapshot.posts.filter(p => !p.parent)) {
      const node = postNode(post), replies = make('div', '', {class: 'room-replies'});
      for (const reply of snapshot.posts.filter(p => p.parent === post.id)) replies.append(postNode(reply, true));
      if (replies.childElementCount) node.append(replies); board.append(node);
    }
    if (!snapshot.posts.length) board.append(make('p', 'No contributions yet.'));
  }
  function downloadFile(blob, name) {
    const url = URL.createObjectURL(blob), a = make('a', '', {href:url, download:name}); a.click(); setTimeout(() => URL.revokeObjectURL(url),2000);
  }
  function exportBoard() {
    if (!snapshot || session?.role !== 'host') return;
    const doc = document.implementation.createHTMLDocument(t('Think Freely · shared room')); doc.documentElement.lang = document.documentElement.lang;
    const charset = doc.createElement('meta'); charset.setAttribute('charset','utf-8'); doc.head.prepend(charset);
    const style = doc.createElement('style'); style.textContent = 'body{font:1rem/1.6 system-ui;max-width:800px;margin:auto;padding:20px}article{border:1px solid #999;padding:12px;margin:12px 0}img{max-width:100%;height:auto}p{white-space:pre-wrap;overflow-wrap:anywhere}.replies{margin-left:20px}'; doc.head.append(style);
    const h = doc.createElement('h1'); h.textContent = snapshot.topic; doc.body.append(h);
    const note = doc.createElement('p'); note.textContent = t('Think Freely · Learning Menu · Only approved shared contributions. Private thinking notes, room code and access keys are excluded.'); doc.body.append(note);
    const add = (post, root) => {
      const a = doc.createElement('article'), name = doc.createElement('h2'); name.textContent = localAlias(post.alias); a.append(name);
      if (post.text) { const p = doc.createElement('p'); p.textContent = post.text; a.append(p); }
      if (post.image) { const image = doc.createElement('img'); image.src = post.image; image.alt = post.description; a.append(image); }
      root.append(a); return a;
    };
    for (const post of snapshot.posts.filter(p => !p.parent && p.approved)) {
      const a = add(post,doc.body), replies = doc.createElement('div'); replies.className = 'replies';
      for (const reply of snapshot.posts.filter(p => p.parent === post.id && p.approved)) add(reply,replies);
      a.append(replies);
    }
    downloadFile(new Blob(['<!doctype html>\n' + doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'}),'think-freely-room.html'); say('Approved shared contributions exported.');
  }
  document.addEventListener('thinkfreely:interface-language', () => {
    refreshStatus();
    renderReply();
    if (!snapshot) return;
    const action = board.contains(document.activeElement) ? document.activeElement.dataset.roomAction : null;
    render(true);
    if (action) [...board.querySelectorAll('[data-room-action]')].find(n => n.dataset.roomAction === action)?.focus({preventScroll: true});
  });
  renderReply();
  if (['host', 'join'].includes(requestedEntry)) toggle.click();
})();
