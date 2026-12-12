// Routes /ws/<CODE> to one Durable Object per room; everything else is static assets.
export default {
  fetch(req, env) {
    const m = new URL(req.url).pathname.match(/^\/ws\/([A-Za-z0-9]{3,8})$/);
    if (m) return env.ROOM.get(env.ROOM.idFromName(m[1].toUpperCase())).fetch(req);
    return env.ASSETS.fetch(req);
  },
};

// One room = 2 seats, the chosen game and its shared state. Games run on the clients;
// the room stores the state and relays it to both players.
export class Room {
  constructor() { this.p = []; this.g = null; this.s = null; this.chat = []; this.ws = new Map(); }

  fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket only', { status: 426 });
    const [client, sv] = Object.values(new WebSocketPair());
    sv.accept();
    let id = null;
    sv.addEventListener('message', (e) => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.t === 'hi') {
        const i = this.p.findIndex((x) => x.id === m.id);
        if (i < 0) {
          if (this.p.length >= 2) { sv.send('{"t":"full"}'); return sv.close(); }
          this.p.push({ id: m.id, n: String(m.n).slice(0, 20) });
        } else this.p[i].n = String(m.n).slice(0, 20);
        id = m.id; this.ws.set(id, sv);
      } else if (id) {
        if (m.t === 'n') {                                             // rename
          const i = this.p.findIndex((q) => q.id === id);
          if (i >= 0) this.p[i].n = String(m.n || '').trim().slice(0, 20) || 'Player';
        } else if (m.t === 'c') {                                             // chat message: relay to both, keep last 50
          const x = String(m.x || '').trim().slice(0, 300);
          if (!x) return;
          const msg = { p: this.p.findIndex((q) => q.id === id), x, ts: Date.now() };
          this.chat.push(msg); if (this.chat.length > 50) this.chat.shift();
          const o = JSON.stringify({ t: 'c', m: msg });
          for (const s of this.ws.values()) try { s.send(o); } catch {}
          return;
        }
        if (m.t === 'g') { this.g = m.g; this.s = m.s; }              // pick game / back to menu
        else if (m.t === 's') this.s = m.s;                            // replace whole state
        else if (m.t === 'k' && this.s && (!m.x || this.s[m.k] == null)) this.s[m.k] = m.v; // set one key (x = only if empty)
      } else return;
      this.bc();
      if (m.t === 'hi') sv.send(JSON.stringify({ t: 'h', l: this.chat })); // chat history for the joiner
    });
    sv.addEventListener('close', () => { if (id && this.ws.get(id) === sv) this.ws.delete(id); this.bc(); });
    return new Response(null, { status: 101, webSocket: client });
  }

  bc() {
    const p = this.p.map((x) => ({ n: x.n, on: this.ws.has(x.id) }));
    for (const [id, w] of this.ws) {
      try { w.send(JSON.stringify({ t: 'r', p, me: this.p.findIndex((x) => x.id === id), g: this.g, s: this.s })); } catch {}
    }
  }
}
