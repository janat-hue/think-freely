import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = new URL('../', import.meta.url);
const origin = 'http://localhost:5600';
const code = 'ABCDEFGHJKLM';
const provision = { code, token: 'test-token', role: 'guest' };
const png = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const sharedPost = { id: 'post-a', approved: false, mine: true, alias: 'Participant 1', text: 'New contribution', description: 'Room code', image: png };
const view = { topic:'Shared creations', mode:'gallery', alias:'Participant 1', moderated:true, expires:Date.now() + 7200000, paused:false, posts:[sharedPost], revision:1, role:'guest' };
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined, headless:true, args:['--no-sandbox']});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
let rejected = false;
let unknownError = false;
await page.route('**/*', async route => {
 const path = new URL(route.request().url()).pathname;
 if (path === '/rooms-config.js') return route.fulfill({contentType:'text/javascript', body:`window.THINK_FREELY_ROOMS={apiBase:'${origin}'}`});
 if (path === '/api/rooms/' + code + '/join') {
  if (rejected) return route.fulfill({status:404,json:{error:'Room closed or expired.'}});
  if (unknownError) return route.fulfill({status:500,json:{error:'UNLOCALIZED SERVER ERROR'}});
  return route.fulfill({json:provision});
 }
 if (path === '/api/rooms/' + code + '/view') return route.fulfill({json:view});
 if (!/^(?:\/|\/(?:locales\/)?[a-z-.]+\.(?:css|js|html))$/.test(path)) return route.fulfill({status:404});
 const filename = path === '/' ? 'index.html' : path.slice(1);
 try { return await route.fulfill({path:fileURLToPath(new URL(filename,root))}); } catch (error) {
  if (error.code === 'ENOENT') return route.fulfill({status:404});
  throw error;
 }
});
async function text(locator, expected) {
 await locator.filter({hasText:expected}).first().waitFor({state:'visible', timeout:4500});
}
try {
 await page.goto(origin + '/?rooms=join&lang=cs');
 const lang = page.locator('#interfaceLanguage'), room = page.locator('#sharedRoomPanel');
 const status = room.locator('.room-status');
 await page.locator('#roomJoinCode').fill('bad');
 await room.locator('button[type=submit]').first().click();
 await text(status, 'Zkontroluj kód místnosti.');
 await lang.selectOption('de');
 await text(status, 'Überprüfe den zwölfstelligen Raumcode.');
 await lang.selectOption('sk');
 await text(status, 'Skontroluj 12-znakový kód miestnosti.');
 await lang.selectOption('it');
 await text(status, 'Controlla il codice della stanza: deve avere 12 caratteri.');
 await lang.selectOption('de');

 rejected = true;
 await page.locator('#roomJoinCode').fill(code);
 await room.locator('button[type=submit]').first().click();
 await text(status, 'Der Raum ist geschlossen oder abgelaufen.');
 await lang.selectOption('fr');
 await text(status, 'La salle est fermée ou a expiré.');
 rejected = false; unknownError = true;
 await room.locator('button[type=submit]').first().click();
 await text(status, 'L’action n’a pas pu être effectuée dans la salle.');
 unknownError = false;
 await room.locator('button[type=submit]').first().click();
 await text(room.locator('.room-meta'), 'Participant·e 1 · Toi · En attente d’approbation');
 await text(room.locator('h3'), view.topic);
 assert.equal(await room.locator('.room-post > p:not(.room-meta)').textContent(), sharedPost.text);
 assert.equal(await room.locator('.room-post img').getAttribute('alt'), sharedPost.description);
 await room.locator('#roomContribution').fill('Room code');
 await lang.selectOption('uk');
 await text(room.locator('.room-meta'), 'Учасник 1 · Ти · Очікує схвалення');
 assert.equal(await room.locator('#roomContribution').inputValue(), 'Room code');
 assert.equal(await room.locator('.room-post > p:not(.room-meta)').textContent(), sharedPost.text);
 assert.equal(await room.locator('.room-post img').getAttribute('alt'), sharedPost.description);
 for(const [language,alias] of [['sk','Účastník 1'],['it','Partecipante 1']]){
  await lang.selectOption(language);
  await text(room.locator('.room-meta'),alias);
  assert.equal(await room.locator('#roomContribution').inputValue(),'Room code');
  assert.equal(await room.locator('.room-post > p:not(.room-meta)').textContent(),sharedPost.text);
  assert.equal(await room.locator('.room-post img').getAttribute('alt'),sharedPost.description);
 }
 await page.goto(origin + '/?rooms=host&lang=de');
 await room.locator('#roomTopicPreset').selectOption('topic-4');
 assert.equal(await room.locator('#roomTopic').inputValue(),'Der Unterricht sollte um neun Uhr beginnen.');
 await lang.selectOption('fr');
 assert.equal(await room.locator('#roomTopic').inputValue(),'Der Unterricht sollte um neun Uhr beginnen.');
 await room.locator('#roomTopicPreset').selectOption('topic-5');
 assert.equal(await room.locator('#roomTopic').inputValue(),'Les vrais amis devraient toujours te dire la vérité.');
 assert.deepEqual(errors,[]);
 console.log('Room localization passed: status/error retranslation, alias, guest/host, presets, and authored drafts/text/image descriptions preserved.');
} finally { await browser.close(); }
