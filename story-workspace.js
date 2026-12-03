/* Keep the actual board in view, without changing its drawing or media state. */
(() => {
 'use strict';
 const root = document.documentElement, body = document.body;
 const byId = id => document.getElementById(id);
 const art = byId('art'), canvas = byId('canvas'), button = byId('storyPictureSize');
 const bottom = art.querySelector('.artbottom'), home = document.createComment('board description');
 const story = byId('storyPanel'), stage = byId('stage');
 const defaultLabel = 'Artwork. Choose Move items to drag objects, text or pictures. Arrow keys move the selected item. Placement controls are also available.';
 const viewport = window.visualViewport;
 const narrow = matchMedia('(max-width: 820px)');
 let active = false;
 bottom.before(home);

 function fitPicture() {
  if (!active) return;
  const height = Math.round(viewport?.height ?? innerHeight);
  const top = Math.max(0, Math.round(viewport?.offsetTop ?? 0));
  root.style.setProperty('--story-visible-height', height + 'px');
  root.style.setProperty('--story-visual-top', top + 'px');
  root.style.setProperty('--story-picture-height', Math.ceil(art.getBoundingClientRect().height) + 'px');
 }
 function resizePicture(expanded) {
  body.classList.toggle('story-picture-expanded', expanded);
  button.setAttribute('aria-expanded', String(expanded));
  button.textContent = expanded ? 'Shrink picture' : 'Enlarge picture';
  fitPicture();
 }
 function updateTextOnly() {
  const hide = byId('textOnly').checked;
  body.classList.toggle('story-text-only', active && hide);
  root.classList.toggle('story-reading', active && !hide);
  if (hide) resizePicture(false);
  fitPicture();
 }
 function setActive(next) {
  if (next !== active) {
   active = next;
   body.classList.toggle('story-open', next);
   if (next) {
    byId('goShare').before(bottom);
    canvas.setAttribute('aria-label', 'Your picture');
    canvas.removeAttribute('aria-describedby');
    canvas.tabIndex = -1;
   } else {
    home.after(bottom);
    canvas.setAttribute('aria-label', defaultLabel);
    canvas.setAttribute('aria-describedby', 'moveHelp');
    canvas.tabIndex = 0;
    resizePicture(false);
   }
  }
  updateTextOnly();
 }
 button.addEventListener('click', () => resizePicture(button.getAttribute('aria-expanded') !== 'true'));
 button.addEventListener('keydown', e => {
  if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
   e.preventDefault();
   resizePicture(false);
  }
 });
 byId('textOnly').addEventListener('change', updateTextOnly);
 narrow.addEventListener('change', () => {
  if (!narrow.matches && active) {
   if (document.activeElement === button) byId('storyHeading').focus({preventScroll: true});
   resizePicture(false);
  }
 });
 viewport?.addEventListener('resize', fitPicture);
 viewport?.addEventListener('scroll', fitPicture);
 new ResizeObserver(fitPicture).observe(art);
 // A focused artwork cannot retain a keyboard editing target in story mode.
 stage.addEventListener('keydown', e => {
  if (active && e.target === canvas) e.stopImmediatePropagation();
 }, true);
 window.ThinkFreelyStoryWorkspace = {setActive};
})();
