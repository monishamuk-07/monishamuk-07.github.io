import { $, $$, STATIC, story, clamp, lerp, smooth, LEN } from './util.js'
import { MILESTONES as M, DIAL } from './content.js'
export function journey() {
  const svg = $('.dial svg'), R = 246, span = 300, ang = y => (-150 + (y - DIAL.from) / (DIAL.to - DIAL.from) * span)
  const pt = (a, r) => { const q = a * Math.PI / 180; return [Math.sin(q) * r, -Math.cos(q) * r] }
  const [x0, y0] = pt(ang(DIAL.from), R), [x1, y1] = pt(ang(DIAL.to), R), arc = `M${x0},${y0}A${R},${R} 0 1 1 ${x1},${y1}`
  let ticks = ''
  for (let i = 0; i <= (DIAL.to - DIAL.from) * 4; i++) {
    const y = DIAL.from + i / 4, yr = i % 4 === 0, a = ang(y), p = pt(a, R - 12), q = pt(a, R - (yr ? 34 : 22)), l = pt(a, R + 28)
    ticks += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke-width="${yr ? 2 : 1}" opacity="${yr ? 1 : .5}"/>` + (yr ? `<text x="${l[0]}" y="${l[1]}">${y === DIAL.to ? 'Next' : y}</text>` : '')
  }
  svg.innerHTML = `<path class="base" d="${arc}"/><path class="fill" pathLength="1" stroke-dasharray="1 2" d="${arc}"/>${ticks}<g class="hand"><line x1="0" y1="-148" x2="0" y2="${-R + 4}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="${-R}" r="11" fill="#ff3d9a" stroke="#0a0b0f" stroke-width="4"/></g>`
  $('.miles').innerHTML = M.map(m => `<article class="mile"><p class="mono">${m.period}</p><h3>${m.title}</h3><p class="place">${m.place}</p><p>${m.line}</p></article>`).join('')
  const fill = $('.fill', svg), hand = $('.hand', svg), yr = $('.dial-y'), miles = $$('.mile')
  const set = y => { const p = (y - DIAL.from) / (DIAL.to - DIAL.from); fill.style.strokeDashoffset = 1 - p; fill.style.opacity = p > .002 ? 1 : 0; hand.setAttribute('transform', `rotate(${ang(y)})`) }
  if (STATIC) { set(DIAL.to); yr.textContent = '2026'; return }
  const draw = t => {
    const s = clamp(t / (LEN.journey - .15)) * (M.length - 1), i = Math.min(M.length - 1, Math.floor(s)), k = smooth((s - i - .3) / .5), nx = M[Math.min(i + 1, M.length - 1)]
    set(lerp(M[i].at, nx.at, k)); yr.textContent = (k > .5 ? nx : M[i]).year
    miles.forEach((m, j) => { const d = i + k - j; m.style.opacity = clamp(1 - Math.abs(d) * 2.2); m.style.visibility = Math.abs(d) > .46 ? 'hidden' : 'visible'; m.style.marginTop = -d * 50 + 'px' })
  }
  story('journey', LEN.journey, draw); draw(0)
}
