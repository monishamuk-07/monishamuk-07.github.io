import { gsap, STATIC, VH, isPhone, clamp } from './util.js'
// Live code: snippets type themselves beside the portrait, code symbols trail
// the cursor and burst out of clicks.
const SNIPPETS = [
  ['docs = retriever.search(query)', 'answer = llm.invoke(docs)', 'return answer'],
  ['crew = Crew(agents=[logistics])', 'plan = crew.kickoff()'],
  ['@app.post("/leads/score")', 'async def score(lead):', '    return agent.run(lead)'],
  ['token = await oauth.exchange(code)', 'user = await graph.me(token)'],
  ['const res = await fetch("/chat")', 'for await (const t of res.body)', '  render(t)'],
  ['SELECT doc FROM chunks', 'ORDER BY embedding <=> query', 'LIMIT 5;'],
]
const SYM = ['{ }', '</>', '=>', '( )', '[ ]', ';', '&&', '01', 'def', '#', '::', '!=']
const KEY = /^(return|async|await|def|const|for|of|from|select|order|by|limit)$/i
export function code() {
  if (STATIC) return
  const c = document.createElement('canvas'), g = c.getContext('2d'), D = Math.min(devicePixelRatio, 2)
  c.className = 'code-fx'; c.setAttribute('aria-hidden', 'true'); document.body.append(c)
  const size = () => { c.width = innerWidth * D; c.height = innerHeight * D }; size(); addEventListener('resize', size)
  const FONT = '"Space Mono",monospace', R = (a, b) => a + Math.random() * (b - a)
  const DARK = ['#ff3d9a', '#a3c4f1', '#ffffff'], LIGHT = ['#d1086b', '#2f66b8', '#0a0b0f']
  const colour = w => KEY.test(w) ? '#ff3d9a' : /^["@]/.test(w) ? '#a3c4f1' : /^[\w]+$/.test(w) ? '#f4f4f2' : '#84afe5'
  const PROG = SNIPPETS.map(s => s.map(l => (l.match(/"[^"]*"?|@?\w+|\s+|[^\w\s"@]+/g) || []).map(w => [w, colour(w)])))
  const LENS = SNIPPETS.map(s => s.reduce((a, l) => a + l.length + 6, 0)) // +6: a short pause at each line end

  // --- symbols: cursor trail and click burst
  const P = []
  const add = (x, y, vx, vy, life, s) => { if (P.length > 70) return; const pal = document.documentElement.dataset.nav === 'dark' ? LIGHT : DARK; P.push({ x, y, vx, vy, life, s, t: 0, c: pal[Math.random() * 3 | 0], w: SYM[Math.random() * SYM.length | 0], r: R(-.35, .35) }) }
  let lx = 0, ly = 0, mx = 0, my = 0, ax = 0, ay = 0, dirty = false
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return
    mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1
    if (Math.hypot(e.clientX - lx, e.clientY - ly) < 60) return
    lx = e.clientX; ly = e.clientY; add(lx + R(8, 18), ly + R(8, 18), R(-10, 10), R(8, 30), R(.7, 1.1), R(11, 14))
  }, { passive: true })
  addEventListener('click', e => { if (!e.clientX || !e.target.closest('a,button')) return; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + R(-.2, .2), v = R(190, 440); add(e.clientX, e.clientY, Math.cos(a) * v, Math.sin(a) * v, R(.7, 1.1), R(12, 17)) } })

  // --- typing slots, kept clear of the face, the title and the quote
  const slots = [{ x: .045, y: .19, d: 14 }, { x: .715, y: .15, d: -18 }, { x: .735, y: .5, d: 24 }]
  let turn = 0
  slots.forEach((s, i) => { s.wait = 1.6 + i * 1.9; s.n = 0 })
  function type(s, t, dt, fade) {
    if (s.wait > 0) { s.wait -= dt; if (s.wait <= 0) { s.k = turn++ % PROG.length; s.t = 0 } return }
    s.t += dt
    const chars = s.t * 26, all = LENS[s.k], hold = all / 26 + 2.6, out = clamp((s.t - hold) / .6)
    if (out >= 1) { s.wait = R(.8, 2); return }
    const ph = isPhone(), fs = ph ? 11 : clamp(innerWidth / 108, 11.5, 15), lh = fs * 1.75, L = SNIPPETS[s.k], cw = fs * .6
    const w = Math.max(...L.map(l => l.length)) * cw + fs * 4.4, h = L.length * lh + fs * 1.5
    let x = ph ? 20 : s.x * innerWidth, y = ph ? innerHeight * .095 : s.y * innerHeight
    if (!ph && x + w > innerWidth - 20) x = innerWidth - 20 - w
    x += ax * s.d; y += ay * s.d * .6 - out * 14
    g.globalAlpha = fade * (1 - out) * clamp(s.t * 4)
    g.fillStyle = '#07080ccc'; g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill()
    g.font = `400 ${fs}px ${FONT}`; g.textBaseline = 'middle'
    let left = chars, cx = x + fs * 3.2, cy = y + fs * .75 + lh / 2, done = true
    PROG[s.k].forEach((line, i) => {
      if (left <= 0 && i) return
      const yy = y + fs * .75 + lh * (i + .5); let xx = x + fs * 3.2
      g.fillStyle = '#9a9ca3'; g.fillText(i + 1, x + fs * 1.1, yy)
      for (const [word, col] of line) { if (left <= 0) break; const part = word.slice(0, Math.ceil(left)); g.fillStyle = col; g.fillText(part, xx, yy); xx += part.length * cw; left -= word.length }
      cx = xx; cy = yy; if (left <= 0) done = false; left -= 6
    })
    if (!done || Math.sin(t * 7) > 0) { g.fillStyle = '#ff3d9a'; g.fillRect(cx + 2, cy - fs * .62, fs * .55, fs * 1.2) }
  }
  gsap.ticker.add((t, ms) => {
    const dt = Math.min(ms, 50) / 1000, fade = document.hidden ? 0 : 1 - clamp(scrollY / (VH() * .22)) // gone before the door rises
    if (!P.length && !fade) { if (dirty) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); dirty = false } return }
    dirty = true; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); g.textAlign = 'left'
    if (fade) { ax += (mx - ax) * .05; ay += (my - ay) * .05; for (const s of isPhone() ? slots.slice(0, 1) : slots) type(s, t, dt, fade) }
    g.textAlign = 'center'; g.textBaseline = 'middle'
    for (let i = P.length; i--;) {
      const p = P[i]; p.t += dt; if (p.t >= p.life) { P.splice(i, 1); continue }
      const f = Math.exp(-2.6 * dt), k = p.t / p.life; p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt
      g.save(); g.globalAlpha = Math.min(1, k * 8) * (1 - k) * .95; g.translate(p.x, p.y); g.rotate(p.r * k); g.font = `400 ${p.s}px ${FONT}`; g.fillStyle = p.c; g.fillText(p.w, 0, 0); g.restore()
    }
    g.globalAlpha = 1
  })
}
