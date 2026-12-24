import { gsap, $, $$, STATIC, story, clamp, pad, LEN } from './util.js'
import { PROJECTS, LINKS } from './content.js'

const row = (inner, c = '') => `<div class="row ${c}" data-b>${inner}</div>`
const ok = '<s>✓</s>'
const net = (cls, lines) => {
  const P = [['Market', 100, 70], ['Logistics', 400, 70], ['Manufacturing', 100, 290], ['Strategy', 400, 290]]
  return `<svg class="net" viewBox="0 0 500 367">${lines ? P.map(p => `<path pathLength="1" class="wire" d="M250,180L${p[1]},${p[2]}"/>`).join('') : ''}
  ${P.map(p => `<g class="${cls}" data-b><rect x="${p[1] - 68}" y="${p[2] - 26}" width="136" height="52" rx="10"/><text x="${p[1]}" y="${p[2] + 5}">${p[0]}</text></g>`).join('')}
  ${lines ? '<g data-b><rect class="c" x="170" y="146" width="160" height="68" rx="34"/><text x="250" y="176">Orchestrator</text><text x="250" y="195">shared state</text></g>' : '<g data-b><text x="250" y="186">No shared view</text></g>'}</svg>`
}
const MOCK = [
  { url: 'lead-intelligence / demo', f: [
    `<h4 data-b>New student leads</h4>${[52, 38, 46, 30].map(w => row(`<u style="--w:${w}%"></u><small>Unscored</small>`)).join('')}`,
    `<h4 data-b>Agents reading the lead</h4>${['Profile analysis', 'Interest detection', 'Lead scoring', 'Recommendations'].map((t, i) => row(`${ok}<span>${t}</span><small>Agent ${i + 1}</small>`, i === 2 ? 'blue' : '')).join('')}`,
    `<div class="two"><div class="score" data-b><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="ringp" pathLength="1" cx="60" cy="60" r="52"/></svg><b data-count="86">86</b></div><div class="col"><h4 data-b>Why this score</h4>${[['Profile', 88], ['Interest', 74], ['Rules met', 92]].map(([t, w]) => `<div data-b>${t}<div class="track" style="margin-top:6px"><i class="grow" style="--w:${w}%"></i></div></div>`).join('')}</div></div>` ] },
  { url: 'supply-chain-optimizer / demo', f: [
    net('q', false), net('', true),
    `<h4 data-b>Background tasks</h4>${['Market analysis', 'Logistics', 'Manufacturing'].map(t => row(`<span style="flex:0 0 40%">${t}</span><div class="track"><i class="grow"></i></div>`)).join('')}${row(`${ok}<span>Strategic plan ready to review</span>`, 'blue')}` ] },
  { url: 'account/login / demo', f: [
    `<h4 data-b>Sign in</h4>${row('<u style="--w:46%"></u><small>Email</small>')}${row('<span>Existing OAuth providers</span><small>Active</small>')}${row('<span>Outlook</span><small>Missing</small>', 'dash')}`,
    `<h4 data-b>Sign in</h4>${row('<span>Existing OAuth providers</span><small>Active</small>')}${row('<span>Continue with Outlook</span><small>→</small>', 'blue')}<div class="flow" data-b><span>Go backend</span><b>→</b><span>OAuth 2.0</span><b>→</b><span>Graph API</span></div>`,
    `<h4 data-b>Signed in with Outlook</h4>${['Outlook login', 'Outlook signup', 'Existing flows compatible', 'Unit tests'].map((t, i) => row(`${ok}<span>${t}</span>`, i ? '' : 'blue')).join('')}` ] },
]
const CAP = ['The problem', 'What I built', 'The result'], SEG = 1.5

export function projects(goTo) {
  const root = $('#projects'), acts = $('.acts', root), tabs = $('.tabs', root)
  acts.innerHTML = PROJECTS.map((p, i) => `<article class="act"><div class="tx"><p class="mono kind">${p.kind}</p><h3>${p.name.map(n => `<span>${n} </span>`).join('')}</h3><p class="hook">${p.hook}</p>
    <div class="beats">${p.beats.map((b, k) => `<div class="beat"><p class="mono">${CAP[k]}</p><p>${b}</p></div>`).join('')}</div><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="mono stack">${p.stack}</p><a class="pill" href="${LINKS.github}" target="_blank" rel="noopener"><span>View on GitHub</span><b>↗</b></a></div>
    <div class="win-w" aria-hidden="true"><div class="win"><div class="win-bar"><i></i><i></i><i></i><span>${MOCK[i].url}</span></div><div class="view">${MOCK[i].f.map(f => `<div class="f">${f}</div>`).join('')}</div></div></div></article>`).join('')
  tabs.innerHTML = PROJECTS.map((p, i) => `<button><b>${pad(i + 1)}</b>${p.tab}</button>`).join('')
  if (STATIC) return
  const els = $$('.act', acts), btns = $$('button', tabs), num = $('.count b', root)
  btns.forEach((b, i) => b.onclick = () => goTo('projects', i * SEG + .25))
  const show = t => {
    const i = clamp(Math.floor((t + .1) / SEG), 0, 2), f = clamp((t - i * SEG) / SEG), k = clamp(Math.floor(f * 3), 0, 2)
    num.textContent = pad(i + 1); btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i) })
    $$('.dots i', els[i]).forEach((d, j) => d.classList.toggle('on', j <= k))
  }
  const tl = story('projects', LEN.projects, show)
  els.forEach((el, i) => {
    const t0 = i * SEG, tx = $('.tx', el), w = $('.win-w', el), beats = $$('.beat', el), fs = $$('.f', el), step = SEG / 3
    if (i) tl.set(el, { visibility: 'visible' }, t0 - .1)
      .fromTo(tx, { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: .28, ease: 'power2.out' }, t0 - .1)
      .fromTo(w, { y: 170, opacity: 0, rotateX: 16, rotateY: -12 }, { y: 0, opacity: 1, rotateX: 0, rotateY: 0, duration: .32, ease: 'power2.out' }, t0 - .1)
    else gsap.set(el, { visibility: 'visible' })
    if (i < 2) tl.to([tx, w], { y: -130, opacity: 0, duration: .19, ease: 'power1.in' }, t0 + SEG - .3).set(el, { visibility: 'hidden' }, t0 + SEG - .11)
    beats.forEach((b, k) => {
      const at = t0 + k * step, f = fs[k], parts = $$('[data-b]', f)
      if (k || i) tl.fromTo([b, f], { opacity: 0 }, { opacity: 1, duration: .1 }, Math.max(0, at - .04)); else gsap.set([b, f], { opacity: 1 })
      if (k || i) tl.fromTo(b, { y: 18 }, { y: 0, duration: .12 }, at - .04)
      if (k < 2) tl.to(b, { opacity: 0, y: -18, duration: .08 }, at + step - .1).to(f, { opacity: 0, duration: .08 }, at + step - .1)
      tl.fromTo(parts, { opacity: k || i ? 0 : .12, y: 16 }, { opacity: 1, y: 0, duration: .1, stagger: { amount: .13 }, ease: 'power2.out' }, at + .01)
      const g = $$('.grow', f), wi = $$('.wire', f), ring = $('.ringp', f), c = $('[data-count]', f)
      if (g.length) tl.fromTo(g, { scaleX: 0 }, { scaleX: 1, duration: .15, stagger: .03 }, at + .1)
      if (wi.length) tl.fromTo(wi, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .14, stagger: .02 }, at + .12)
      if (ring) tl.fromTo(ring, { strokeDashoffset: 1 }, { strokeDashoffset: .14, duration: .24 }, at + .05)
      if (c) { const v = { n: 0 }; tl.to(v, { n: +c.dataset.count, duration: .24, onUpdate: () => { c.textContent = Math.round(v.n) } }, at + .05) }
    })
  })
  show(0)
}
