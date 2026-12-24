import { gsap, $, STATIC, whileVisible, clamp } from './util.js'
import { SKILLS } from './content.js'

const TONES = [
  { a: '#4a5160', b: '#11141b', c: '#07080c', t: '#ffffff', e: null },
  { a: '#a3c4f1', b: '#84afe5', c: '#4f88d8', t: '#0a0b0f', e: null },
  { a: '#ffffff', b: '#ffffff', c: '#f4f4f2', t: '#0a0b0f', e: '#0a0b0f40' },
  { a: '#ff8fc4', b: '#ff3d9a', c: '#e01f7d', t: '#0a0b0f', e: null },
]
export function skills() {
  $('.legend').innerHTML = SKILLS.map(s => `<span><i class="t${s.tone}"></i>${s.family}</span>`).join('')
  $('.skills-sr').innerHTML = SKILLS.map(s => `<h3>${s.family}</h3><ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>`).join('')
  const cv = $('.balls'), g = cv.getContext('2d'), DPR = Math.min(devicePixelRatio, 2)
  let W = 0, H = 0, B = [], dropped = false, on = false, acc = 0
  const mouse = { x: -999, y: -999, vx: 0, vy: 0, t: 0 }; let held = null
  const all = SKILLS.flatMap(s => s.items.map(t => ({ t, tone: s.tone })))
  // interleave families so the pile mixes tones; fixed seed keeps it repeatable
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[all[i], all[j]] = [all[j], all[i]] }

  function sprite(b) {
    const s = document.createElement('canvas'), r = b.r, c = s.getContext('2d'), T = TONES[b.tone]
    s.width = s.height = Math.ceil((r * 2 + 4) * DPR); c.scale(DPR, DPR); c.translate(r + 2, r + 2)
    let gr = c.createRadialGradient(-r * .35, -r * .42, r * .05, 0, 0, r); gr.addColorStop(0, T.a); gr.addColorStop(.5, T.b); gr.addColorStop(1, T.c)
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r - .5, 0, 7); c.fill()
    if (T.e) { c.strokeStyle = T.e; c.lineWidth = 1; c.stroke() }
    c.save(); c.translate(-r * .28, -r * .62); c.rotate(-.42); c.scale(1, .42); gr = c.createRadialGradient(0, 0, 0, 0, 0, r * .42); gr.addColorStop(0, `rgba(255,255,255,${b.tone === 0 ? .5 : .75})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r * .42, 0, 7); c.fill(); c.restore()
    // name, broken into lines and fitted to the ball
    const words = b.t.split(' '); let fs = Math.min(18, r * .34), lines
    for (; fs > 7; fs -= .5) {
      c.font = `500 ${fs}px "Inter Tight Variable",sans-serif`; lines = []; let l = ''
      const max = r * 1.72
      for (const w of words) { const n = l ? l + ' ' + w : w; if (l && c.measureText(n).width > max * .9) { lines.push(l); l = w } else l = n } lines.push(l)
      const h = lines.length * fs * 1.12
      if (h < r * 1.45 && lines.every((x, i) => { const y = Math.abs((i - (lines.length - 1) / 2) * fs * 1.12) + fs * .5; return c.measureText(x).width < 2 * Math.sqrt(Math.max(0, r * r * .86 - y * y)) })) break
    }
    c.fillStyle = T.t; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((x, i) => c.fillText(x, 0, (i - (lines.length - 1) / 2) * fs * 1.12 + fs * .04))
    return s
  }
  function build() {
    const w = cv.clientWidth, h = cv.clientHeight; if (w < 80 || h < 200 || (w === W && Math.abs(h - H) < 2)) return
    const ow = W; W = w; H = h; cv.width = W * DPR; cv.height = H * DPR
    const wt = all.map(b => .82 + Math.min(.36, Math.max(...b.t.split(' ').map(x => x.length)) * .034)), sum = wt.reduce((a, x) => a + x * x, 0)
    const k = Math.sqrt(W * H * .45 / (Math.PI * sum)) // the balls cover about half of the area
    B = all.map((b, i) => ({ ...b, r: k * wt[i], x: 0, y: 0, px: 0, py: 0 }))
    B.forEach(b => { b.s = sprite(b) }); place(ow && dropped)
  }
  function place() { // stacked above the ceiling, ready to fall
    let x = 0, y = -20, rowH = 0
    for (const b of B) { if (x + b.r * 2 > W) { x = rnd() * W * .12; y -= rowH; rowH = 0 } b.x = b.px = x + b.r; b.y = b.py = y - b.r - rnd() * 30; x += b.r * 2 + 2; rowH = Math.max(rowH, b.r * 2 + 6) }
  }
  const STEP = 1 / 60, G = 2600 * STEP * STEP
  function step() {
    const floor = H - (parseFloat(getComputedStyle(cv).getPropertyValue('--f')) || 0)
    for (const b of B) {
      if (b === held) { b.px = b.x; b.py = b.y; b.x += clamp(mouse.x - b.x, -70, 70) * .5; b.y += clamp(mouse.y - b.y, -70, 70) * .5; continue }
      let vx = (b.x - b.px) * .994, vy = (b.y - b.py) * .997; const sp = Math.hypot(vx, vy), m = 46
      if (sp > m) { vx *= m / sp; vy *= m / sp } if (sp < .03) vx = 0
      b.px = b.x; b.py = b.y; b.x += vx; b.y += vy + G
      // the cursor pushes balls aside
      if (!held) { const dx = b.x - mouse.x, dy = b.y - mouse.y, R = b.r + 26, d = Math.hypot(dx, dy); if (d < R && d > .01) { const p = (R - d) * .35; b.x += dx / d * p; b.y += dy / d * p } }
    }
    for (let it = 0; it < 6; it++) {
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const a = B[i], b = B[j], dx = b.x - a.x, R = a.r + b.r; if (dx > R || dx < -R) continue
        const dy = b.y - a.y, q = dx * dx + dy * dy; if (q >= R * R || q === 0) continue
        const d = Math.sqrt(q), o = (R - d) / d, ma = a === held ? 0 : b.r * b.r, mb = b === held ? 0 : a.r * a.r, s = o / (ma + mb)
        a.x -= dx * s * ma; a.y -= dy * s * ma; b.x += dx * s * mb; b.y += dy * s * mb
        if (it === 0) { // damp the closing speed so impacts bounce softly instead of exploding
          const nx = dx / d, ny = dy / d, rv = ((b.x - b.px) - (a.x - a.px)) * nx + ((b.y - b.py) - (a.y - a.py)) * ny
          if (rv > 1.5) { const e = (rv - 1.5) * .3; if (ma) { a.px -= nx * e; a.py -= ny * e } if (mb) { b.px += nx * e; b.py += ny * e } }
        }
      }
      for (const b of B) {
        if (b.x < b.r) { const v = b.x - b.px; b.x = b.r; if (v < -1) b.px = b.x + v * .45 }
        else if (b.x > W - b.r) { const v = b.x - b.px; b.x = W - b.r; if (v > 1) b.px = b.x + v * .45 }
        if (b.y > floor - b.r) { const v = b.y - b.py; b.y = floor - b.r; if (v > 3) b.py = b.y + v * .38 }
      }
    }
  }
  function draw() { g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H); for (const b of B) if (b.y > -b.r) g.drawImage(b.s, b.x - b.r - 2, b.y - b.r - 2, b.r * 2 + 4, b.r * 2 + 4) }
  cv.style.setProperty('--f', isNaN(innerHeight) ? 0 : 0)
  const boot = () => { build(); if (STATIC) { for (let i = 0; i < 420; i++) step(); draw() } }
  document.fonts.load('500 16px "Inter Tight Variable"').finally(boot)
  new ResizeObserver(() => { if (B.length) boot() }).observe(cv)
  if (STATIC) return

  gsap.ticker.add((t, dt) => {
    if (!on || !B.length) return
    if (!dropped) { if (cv.getBoundingClientRect().top > H * .35) return; dropped = true }
    acc = Math.min(acc + dt / 1000, STEP * 4); while (acc >= STEP) { step(); acc -= STEP } draw()
  })
  whileVisible('skills', a => { on = a; if (!a) { held = null; if (dropped) { dropped = false; place(); draw() } } })

  const at = e => { const r = cv.getBoundingClientRect(), s = W / r.width; return [(e.clientX - r.left) * s, (e.clientY - r.top) * s] }
  const pick = (x, y) => B.find(b => Math.hypot(b.x - x, b.y - y) < b.r)
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return;[mouse.x, mouse.y] = at(e) })
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return;[mouse.x, mouse.y] = at(e); held = pick(mouse.x, mouse.y) || null; if (held) { cv.setPointerCapture(e.pointerId); cv.classList.add('hold') } })
  const drop = () => { held = null; cv.classList.remove('hold') }
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop)
  cv.addEventListener('pointerleave', () => { if (!held) mouse.x = mouse.y = -999 })
  // touch: a sideways move or a short hold grabs the ball, a quick vertical swipe still scrolls
  let cand = null, sx, sy, t0
  cv.addEventListener('touchstart', e => { const p = e.touches[0];[sx, sy] = at(p); t0 = performance.now(); cand = pick(sx, sy) }, { passive: true })
  cv.addEventListener('touchmove', e => {
    const [x, y] = at(e.touches[0])
    if (cand && !held) { if (performance.now() - t0 > 160 || Math.abs(x - sx) > Math.abs(y - sy)) held = cand; else { cand = null; return } }
    if (held) { if (e.cancelable) e.preventDefault(); mouse.x = x; mouse.y = y }
  }, { passive: false })
  const end = () => { held = cand = null; mouse.x = mouse.y = -999 }
  cv.addEventListener('touchend', end); cv.addEventListener('touchcancel', end)
}
