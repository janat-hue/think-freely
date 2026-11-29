// In-memory transaction adapter for local tests only.
export class Store {
  data = new Map(); alarm = null; queue = Promise.resolve();
  async get(key) { return structuredClone(this.data.get(key)); }
  async put(key, value) { this.data.set(key, structuredClone(value)); }
  async delete(keys) { for (const key of Array.isArray(keys) ? keys : [keys]) this.data.delete(key); }
  async list({prefix = ''} = {}) { return new Map([...this.data].filter(([k]) => k.startsWith(prefix)).map(([k,v]) => [k,structuredClone(v)])); }
  async setAlarm(value) { this.alarm = value; }
  async deleteAlarm() { this.alarm = null; }
  transaction(callback) {
    const run = this.queue.then(async () => {
      const before = structuredClone(this.data), alarm = this.alarm;
      try { return await callback(this); } catch (e) { this.data = before; this.alarm = alarm; throw e; }
    });
    this.queue = run.catch(() => {}); return run;
  }
}
