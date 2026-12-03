import {cloudRequest} from './word-cloud-worker.mjs';
export {WordCloud} from './word-cloud-worker.mjs';
import {DurableObject} from 'cloudflare:workers';
import {RoomModel, RoomError, readJSON, roomCode, normalCode, validCode, token, digest} from './collaboration-core.mjs';
const baseHeaders = {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer'};
const json = (body, status = 200) => Response.json(body, {status, headers: baseHeaders});
const auth = r => r.headers.get('Authorization')?.replace(/^Bearer /, '') || '';
export class CollaborativeRoom extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.model = new RoomModel(ctx.storage); }
  async alarm() { return this.model.alarm(); }
  async fetch(request) {
    try {
      const url = new URL(request.url), action = url.pathname.slice(1);
      const body = request.method === 'POST' ? await readJSON(request) : {};
      const result = action === 'init' ? await this.model.init(body) : await this.model.run(action, body, auth(request), url.searchParams.get('since'));
      return json(result);
    } catch (e) { return json({error: e instanceof RoomError ? e.message : 'Room request failed.'}, e instanceof RoomError ? e.status : 500); }
  }
}
export async function handleRequest(request, env) {
  const url = new URL(request.url);
  if (url.pathname === '/api/clouds' || url.pathname.startsWith('/api/clouds/')) return cloudRequest(request, env);
  const origin = request.headers.get('Origin');
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (url.pathname === '/health' && request.method === 'GET') return json({service: 'Think Freely shared rooms', configured: (env.ROOM_CREATOR_KEY?.length >= 24) && allowed.length > 0});
  if (!origin || !allowed.includes(origin)) return json({error: 'Origin not allowed.'}, 403);
  const cors = {'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '600'};
  const wrap = response => { const headers = new Headers(response.headers); for (const [k,v] of Object.entries(cors)) headers.set(k,v); return new Response(response.body, {status: response.status, headers}); };
  if (request.method === 'OPTIONS') return wrap(new Response(null, {status: 204}));
  try {
    if (!env.ROOM_CREATOR_KEY || env.ROOM_CREATOR_KEY.length < 24) throw new RoomError('Room creation is not configured.', 503);
    const ns = env.COLLAB_ROOMS.jurisdiction('eu');
    if (url.pathname === '/api/rooms' && request.method === 'POST') {
      const credential = auth(request);
      if (credential.length > 200 || await digest(credential) !== await digest(env.ROOM_CREATOR_KEY)) throw new RoomError('Host access key required.', 403);
      const body = await readJSON(request), host = token(), hostHash = await digest(host);
      for (let attempt = 0; attempt < 3; attempt++) {
        const code = roomCode();
        const response = await ns.getByName(code).fetch('https://room.internal/init', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...body, hostHash})});
        if (response.status === 409) continue;
        if (!response.ok) return wrap(response);
        return wrap(json({code, token: host, role: 'host', ...await response.json()}, 201));
      }
      throw new RoomError('Please try creating the room again.', 503);
    }
    const match = url.pathname.match(/^\/api\/rooms\/([^/]+)\/(join|view|post|moderate|pause|close)$/);
    if (!match) throw new RoomError('Not found.', 404);
    const code = normalCode(match[1]), action = match[2];
    if (!validCode(code)) throw new RoomError('Check the room code.', 400);
    if (request.method !== (action === 'view' ? 'GET' : 'POST')) throw new RoomError('Method not allowed.', 405);
    const secret = action === 'join' ? token() : auth(request);
    const body = request.method === 'POST' ? await readJSON(request) : null;
    const endpoint = new URL('https://room.internal/' + action);
    if (action === 'view' && url.searchParams.has('since')) endpoint.searchParams.set('since', url.searchParams.get('since'));
    const response = await ns.getByName(code).fetch(endpoint.href, {method: request.method, headers: {Authorization: 'Bearer ' + secret, ...(body ? {'Content-Type': 'application/json'} : {})}, ...(body ? {body: JSON.stringify(body)} : {})});
    if (action === 'join' && response.ok) return wrap(json({...await response.json(), token: secret, code}));
    return wrap(response);
  } catch (e) { return wrap(json({error: e instanceof RoomError ? e.message : 'Room service unavailable.'}, e instanceof RoomError ? e.status : 503)); }
}
export default {fetch: handleRequest};
