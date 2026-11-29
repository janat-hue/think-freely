// Shared room model. No student accounts, analytics or automatic workspace uploads.
export const LIMITS = Object.freeze({ttl: 2 * 60 * 60 * 1000, members: 60, posts: 200, text: 3000, image: 95000, body: 110000});
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export function roomCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, b => ALPHABET[b % ALPHABET.length]).join('');
}
export function normalCode(value) { return typeof value === 'string' ? value.toUpperCase().replace(/[\s-]/g, '') : ''; }
export const validCode = value => /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{12}$/.test(value);
export const token = () => Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
export async function digest(value) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))), b => b.toString(16).padStart(2, '0')).join('');
}
export class RoomError extends Error { constructor(message, status = 400) { super(message); this.status = status; } }
const requireThat = (condition, message, status) => { if (!condition) throw new RoomError(message, status); };
export function validPicture(value) {
  if (!value) return true;
  if (typeof value !== 'string' || value.length > LIMITS.image || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)) return false;
  try { const b = atob(value.split(',')[1]); return b.length > 4 && b.charCodeAt(0) === 255 && b.charCodeAt(1) === 216 && b.charCodeAt(b.length - 2) === 255 && b.charCodeAt(b.length - 1) === 217; } catch { return false; }
}
export async function readJSON(request) {
  requireThat(request.headers.get('Content-Type')?.split(';')[0] === 'application/json' && request.body, 'Send JSON.');
  const reader = request.body.getReader(), chunks = []; let length = 0;
  try {
    while (true) {
      const {value, done} = await reader.read(); if (done) break;
      length += value.byteLength;
      if (length > LIMITS.body) { await reader.cancel(); throw new RoomError('Contribution too large.', 413); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try {
    const bytes = new Uint8Array(length); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    const body = JSON.parse(new TextDecoder().decode(bytes));
    requireThat(body && typeof body === 'object' && !Array.isArray(body), 'Send a JSON object.'); return body;
  } catch (e) { if (e instanceof RoomError) throw e; throw new RoomError('Invalid JSON.'); }
}
export class RoomModel {
  constructor(storage, now = () => Date.now()) { this.storage = storage; this.now = now; }
  async init(body) {
    requireThat(typeof body.topic === 'string' && body.topic.trim().length > 0 && body.topic.trim().length <= 300, 'Choose a topic (up to 300 characters).');
    requireThat(['gallery', 'silent'].includes(body.mode), 'Choose a room format.');
    requireThat(typeof body.moderated === 'boolean', 'Choose how contributions appear.');
    requireThat(/^[a-f0-9]{64}$/.test(body.hostHash), 'Host access required.', 403);
    return this.storage.transaction(async s => {
      requireThat(!await s.get('room'), 'Room code already used.', 409);
      const expires = this.now() + LIMITS.ttl;
      await s.put('room', {topic: body.topic.trim(), mode: body.mode, moderated: body.moderated, hostHash: body.hostHash, expires, revision: 1, members: 0, posts: 0, paused: false});
      await s.setAlarm(expires); return {expires};
    });
  }
  async run(action, body, secret, since = null) {
    // Hash the capability before opening the transaction; plaintext tokens are never stored.
    requireThat(typeof secret === 'string' && /^[a-f0-9]{64}$/.test(secret), 'Join the room first.', 403);
    const hash = await digest(secret), now = this.now();
    return this.storage.transaction(async s => {
      const room = await s.get('room');
      requireThat(room && room.expires > now, 'Room closed or expired.', 404);
      if (action === 'join') {
        requireThat(!room.paused, 'The host has paused this room.', 409);
        const existing = await s.get('member:' + hash);
        if (!existing) {
          requireThat(room.members < LIMITS.members, 'Room participant limit reached.', 409);
          room.members++;
          await s.put('member:' + hash, {alias: 'Participant ' + room.members, lastPost: 0});
          room.revision++; await s.put('room', room);
        }
        return {role: 'guest', expires: room.expires};
      }
      const host = hash === room.hostHash;
      const member = host ? {alias: 'Host', lastPost: room.hostLastPost || 0} : await s.get('member:' + hash);
      requireThat(member, 'Join the room first.', 403);
      const allPosts = async () => Array.from((await s.list({prefix: 'post:'})).values());
      if (action === 'view') {
        const summary = {topic: room.topic, mode: room.mode, moderated: room.moderated, expires: room.expires, paused: room.paused, role: host ? 'host' : 'guest', alias: member.alias, revision: room.revision};
        if (String(since) === String(room.revision)) return {...summary, unchanged: true};
        const all = await allPosts(), byId = new Map(all.map(p => [p.id, p]));
        const visible = p => host || (p.approved && (!p.parent || byId.get(p.parent)?.approved)) || (p.author === hash && (!p.parent || byId.get(p.parent)?.approved));
        return {...summary, posts: all.filter(visible).sort((a,b) => a.created - b.created || a.id.localeCompare(b.id)).map(({author, ...post}) => ({...post, mine: author === hash}))};
      }
      if (action === 'post') {
        requireThat(!room.paused, 'The host has paused this room.', 409);
        requireThat(typeof body.id === 'string' && /^[a-f0-9-]{36}$/.test(body.id), 'Invalid contribution ID.');
        const existing = await s.get('post:' + body.id);
        if (existing) { requireThat(existing.author === hash, 'Contribution ID already used.', 409); return {id: existing.id, approved: existing.approved}; }
        requireThat(now - member.lastPost >= 1000, 'Please wait a moment before posting again.', 429);
        const text = typeof body.text === 'string' ? body.text.trim() : '', image = body.image || '', description = typeof body.description === 'string' ? body.description.trim() : '';
        requireThat(text.length <= LIMITS.text && description.length <= 500 && (text || image) && validPicture(image), 'Use a short text or a small JPEG picture.');
        requireThat(!image || description, 'Add a short description of the picture.');
        requireThat(room.mode !== 'silent' || !image, 'Silent debate uses written contributions.');
        requireThat(room.posts < LIMITS.posts, 'Room contribution limit reached.', 409);
        let parent = null;
        if (body.parent) {
          const original = typeof body.parent === 'string' ? await s.get('post:' + body.parent) : null;
          requireThat(original && (host || original.approved), 'This contribution is not available to reply to.', 404);
          parent = original.parent || original.id;
          const root = await s.get('post:' + parent);
          requireThat(root && (host || root.approved), 'This discussion is unavailable.', 404);
        }
        const approved = host || !room.moderated;
        await s.put('post:' + body.id, {id: body.id, parent, text, image, description, author: hash, alias: member.alias, approved, created: now});
        room.posts++; room.revision++;
        if (host) room.hostLastPost = now; else { member.lastPost = now; await s.put('member:' + hash, member); }
        await s.put('room', room); return {id: body.id, approved};
      }
      requireThat(host, 'Only the host can do this.', 403);
      if (action === 'moderate') {
        requireThat(['approve', 'remove'].includes(body.action) && typeof body.id === 'string', 'Invalid moderation action.');
        const post = await s.get('post:' + body.id); requireThat(post, 'Contribution unavailable.', 404);
        if (body.action === 'approve') {
          if (post.parent) { const root = await s.get('post:' + post.parent); requireThat(root?.approved, 'Approve the original contribution first.', 409); }
          post.approved = true; await s.put('post:' + post.id, post);
        } else {
          const affected = (await allPosts()).filter(p => p.id === post.id || p.parent === post.id);
          await s.delete(affected.map(p => 'post:' + p.id)); room.posts -= affected.length;
        }
        room.revision++; await s.put('room', room); return {ok: true};
      }
      if (action === 'pause') {
        requireThat(typeof body.paused === 'boolean', 'Choose whether the room is paused.');
        room.paused = body.paused; room.revision++; await s.put('room', room); return {ok: true};
      }
      if (action === 'close') {
        // Keep a small tombstone so old codes can never grant access to a different room.
        const keys = [...(await s.list()).keys()].filter(k => k !== 'room');
        if (keys.length) await s.delete(keys);
        await s.put('room', {expires: 0}); await s.deleteAlarm(); return {ok: true};
      }
      throw new RoomError('Not found.', 404);
    });
  }
  async alarm() {
    return this.storage.transaction(async s => {
      const room = await s.get('room');
      if (room?.expires > this.now()) { await s.setAlarm(room.expires); return; }
      const keys = [...(await s.list()).keys()].filter(k => k !== 'room');
      if (keys.length) await s.delete(keys);
      await s.put('room', {expires: 0}); await s.deleteAlarm();
    });
  }
}
