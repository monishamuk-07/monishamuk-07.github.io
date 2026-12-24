import { gsap, $, $$, STATIC, story, isPhone, clamp, lerp, smooth, whileVisible, ScrollTrigger } from './util.js'
import { COUNTERS, FACTS } from './content.js'

export const S = { shrink: 0, open: 0, grow: 0, read: 0, fade: 1, lines: 0, cnt: 0, cntA: 1, copy: 0 }
export const aboutOpen = () => S.grow > .93
export const panelFull = () => S.shrink < .06
export function door() {
  const root = $('#why'), leaves = $('.leaves'), L = $('.leaf.l'), Rr = $('.leaf.r'), panel = $('.door-panel'), about = $('.about'), inn = $('.about-in'), svg = $('.lines'), stage = $('.stage', root)
  const copy = '<div class="arch-c"><p class="mono">Why me</p><h2>AI that earns <em>real results</em></h2><p>I build LLM applications and integrate them into existing business workflows.</p><p class="sign">Monisha Mukherjee</p></div>'
  L.innerHTML = Rr.innerHTML = copy
  $('.counters').innerHTML = COUNTERS.map(c => `<div><b>${STATIC ? c.n : 0}${c.suffix}</b><p class="mono">${c.text}</p></div>`).join('')
  $('.facts').innerHTML = FACTS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')
  if (STATIC) return
  const nums = $$('.counters b'), boxes = $$('.counters>div')
  let W, H, a // arch rect
  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight
    const ph = isPhone(), h = H * (ph ? .5 : .7), w = ph ? Math.min(W * .74, h * .74) : Math.min(h * .62, W * .34)
    a = { w, h, x: (W - w) / 2, y: ph ? H * .235 : H * .16 }
    Object.assign(leaves.style, { left: a.x + 'px', top: a.y + 'px', width: w + 'px', height: h + 'px' })
    leaves.style.setProperty('--aw', w + 'px')
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    svg.innerHTML = boxes.map((b, i) => {
      const x = b.offsetLeft, y = b.offsetTop, bw = b.offsetWidth, bh = b.offsetHeight, left = i % 2 === 0
      if (ph) { const cx = left ? W * .27 : W * .73, top = i < 2, ny = (cx - W / 2) / (w / 2), arcY = a.y + w / 2 - Math.sqrt(Math.max(0, 1 - ny * ny)) * w / 2
        return `<path pathLength="1" d="M${cx},${top ? y + bh + 8 : y - 8}V${top ? arcY : a.y + h}"/>` }
      const ly = y + bh + 16, x0 = left ? x : x + bw, edge = left ? a.x : a.x + w, ty = i < 2 ? a.y + h * .42 : a.y + h * .74, k = left ? edge - 46 : edge + 46
      return `<path pathLength="1" d="M${x0},${ly}H${k - (left ? 30 : -30)}L${k},${ty}H${edge}"/>`
    }).join('')
    draw()
  }
  // doorway as an inset() clip: k=0 the arch, k=1 the whole screen
  const clip = k => {
    const o = .02, l = lerp(a.x, -W * o, k), t = lerp(a.y, -H * o, k), r = lerp(W - a.x - a.w, -W * o, k), b = lerp(H - a.y - a.h, -H * o, k)
    const rad = lerp(a.w / 2, 0, clamp((k - .55) / .45)) * lerp(1, (W - l - r) / a.w, clamp(1 - k))
    return `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px ${rad}px 0 0)`
  }
  function draw() {
    if (!a) return
    const shut = S.shrink >= 1
    panel.style.visibility = shut ? 'hidden' : 'visible'
    panel.style.clipPath = clip(1 - S.shrink)
    panel.lastElementChild.style.opacity = 1 - S.shrink
    leaves.style.visibility = shut && S.grow < 1 ? 'visible' : 'hidden'
    leaves.style.opacity = S.fade * (1 - smooth((S.grow - .35) / .4))
    leaves.style.transform = `scale(${lerp(1, H / a.h * 1.5, S.grow)})`
    L.style.transform = `rotateY(${-112 * S.open}deg)`; Rr.style.transform = `rotateY(${112 * S.open}deg)`
    for (const l of [L, Rr]) { l.style.setProperty('--shade', S.open * .72); l.firstElementChild.style.opacity = S.open > .78 ? 0 : S.copy }
    about.style.visibility = S.open > .001 ? 'visible' : 'hidden'
    about.style.clipPath = S.grow >= 1 ? 'none' : clip(S.grow)
    const over = Math.max(0, inn.offsetHeight - H)
    inn.style.transform = `translateY(${-over * S.read}px) scale(${lerp(.72, 1, S.grow)})`
    inn.style.transformOrigin = `50% ${H / 2}px`
    nums.forEach((n, i) => { n.textContent = Math.round(COUNTERS[i].n * S.cnt) + COUNTERS[i].suffix })
    svg.style.opacity = $('.counters').style.opacity = S.cntA
    $$('path', svg).forEach(p => { p.style.strokeDashoffset = 1 - S.lines })
  }
  gsap.set(boxes, { opacity: 0, y: 40 })
  const tl = story('why', 6.6, draw)
  tl.to(S, { shrink: 1, duration: .95, ease: 'power2.inOut' }, .05)
    .to(S, { copy: 1, duration: .35 }, .95)
    .to(boxes, { opacity: 1, y: 0, duration: .35, stagger: .06, ease: 'power2.out' }, .92)
    .to(S, { cnt: 1, duration: .8, ease: 'power2.out' }, .9).to(S, { lines: 1, duration: .6 }, 1.05)
    .to('.hint', { opacity: 1, duration: .2 }, 1.5).to('.hint', { opacity: 0, duration: .2 }, 2.1)
    .to(S, { cntA: 0, duration: .4 }, 2.15)
    .to(S, { open: 1, duration: .95, ease: 'power1.inOut' }, 2.15)
    .to(S, { grow: 1, duration: 1, ease: 'power2.in' }, 2.6)
    .to(S, { read: 1, duration: .8 }, 3.75)
    .to(S, { grow: 0, duration: .8, ease: 'power2.out' }, 4.7)
    .to(S, { open: 0, duration: .75, ease: 'power1.inOut' }, 5.1)
    .to(S, { fade: 0, duration: .65 }, 5.95)
  measure()
  document.fonts.ready.then(measure)
  ScrollTrigger.addEventListener('refresh', measure)
}
