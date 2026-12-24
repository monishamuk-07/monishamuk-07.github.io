import { $, $$, STATIC, story, clamp, smooth, pad, LEN } from './util.js'
import { NUMBERS as N, CERTIFICATIONS, HONOURS } from './content.js'
export function recognition() {
  const list = CERTIFICATIONS.length ? CERTIFICATIONS : HONOURS, fmt = (n, v) => v.toFixed(n.dec || 0) + n.suffix
  $('.num-stack').innerHTML = N.map(n => `<div class="num"><div class="roll"><b>${fmt(n, n.n)}</b></div><h3>${n.text}</h3><p class="mono">${n.sub}</p></div>`).join('')
  $('.register ol').innerHTML = list.map(([a, b], i) => `<li><b>${pad(i + 1)}</b><h3>${a}</h3><p class="mono">${b}</p></li>`).join('')
  $('.reg-t').textContent = CERTIFICATIONS.length ? 'Certifications' : 'Competitions'
  const cnt = $('.reg-c'), els = $$('.num'), li = $$('.register li'), bar = $('.bar i'), idx = $('.num-i')
  cnt.textContent = `${list.length} / ${list.length}`
  if (STATIC) return
  const draw = t => {
    const s = clamp(t / LEN.recognition, 0, .9999) * N.length, i = Math.floor(s), f = s - i, last = i === N.length - 1
    els.forEach((el, j) => {
      const inn = j === i ? (i ? smooth(f / .32) : 1) : 0, out = j === i && !last ? smooth((f - .84) / .16) : 0
      el.style.visibility = j === i ? 'visible' : 'hidden'; el.style.opacity = j === i ? Math.min(1, inn * 1.6) * (1 - out) : 0
      if (j !== i) return
      const b = $('b', el); b.textContent = fmt(N[i], N[i].n * smooth(f / .5)); b.style.transform = `translateY(${(1 - inn) * 100 - out * 60}%)`
    })
    bar.style.transform = `scaleX(${N[i].bar * smooth(f / .5)})`; idx.textContent = pad(i + 1)
    const q = clamp(t / (LEN.recognition * .8)) * list.length; let done = 0
    li.forEach((el, j) => { const k = clamp(q - j + .15); el.style.opacity = smooth(k * 2.4); el.style.transform = `translateY(${(1 - smooth(k * 2)) * 24}px)`; el.style.setProperty('--l', smooth(k * 1.3)); if (k > .2) done = j + 1 })
    li.forEach((el, j) => el.classList.toggle('new', j === done - 1)); cnt.textContent = `${done} / ${list.length}`
  }
  story('recognition', LEN.recognition, draw); draw(0)
}
