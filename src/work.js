import { gsap, $, $$, STATIC, story, clamp, smooth, pad, whileVisible, LEN, VH, play, isPhone } from './util.js'
import { FILMS } from './content.js'

export function work(lenis) {
  const root = $('#work'), reel = $('.reel'), info = $('.film-info'), sm = isPhone() ? '-sm' : ''
  $('.count span', root).textContent = pad(FILMS.length)
  reel.innerHTML = FILMS.map(f => `<div class="film"><video muted loop playsinline preload="none" poster="./media/${f.id}.webp" data-src="./media/${f.id}${sm}.mp4" aria-label="${f.title}"></video><canvas width="320" height="180" aria-hidden="true"></canvas></div>`).join('')
  info.innerHTML = FILMS.map((f, i) => `<div><div><p class="mono">${f.kind}</p><h3>${f.title}</h3><p>${f.line}</p></div><button class="watch" data-i="${i}">Watch full screen ↗</button></div>`).join('')
  // lightbox: same clip in its original colours
  const box = $('.lightbox'), bv = $('video', box)
  $$('.watch', info).forEach(b => b.onclick = () => { const f = FILMS[b.dataset.i]; bv.src = `./media/${f.id}-full.mp4`; bv.muted = true; $('p', box).textContent = f.title; box.showModal(); lenis?.stop(); play(bv) })
  $('.close', box).onclick = () => box.close()
  box.onclick = e => { if (e.target === box) box.close() }
  box.addEventListener('close', () => { bv.pause(); bv.removeAttribute('src'); bv.load(); lenis?.start() })
  if (STATIC) return

  const films = $$('.film', reel), vids = $$('video', reel), ctx = $$('canvas', reel).map(c => c.getContext('2d')), infos = [...info.children], num = $('.count b', root)
  const posters = FILMS.map((f, i) => { const im = new Image(); im.onload = () => ctx[i].drawImage(im, 0, 0, 320, 180); im.src = `./media/${f.id}.webp`; return im })
  let pos = -.75, live = false, cur = -1
  function draw() {
    const fw = films[0].offsetWidth, gap = fw * 1.36
    films.forEach((el, i) => {
      const d = i - pos, e = clamp(d, -1.6, 1.6), off = Math.abs(d) > 1.5
      el.style.visibility = off ? 'hidden' : 'visible'
      if (off) { vids[i].pause(); return }
      // bent away at the sides, flat in the centre
      const k = Math.sign(e) * Math.pow(Math.min(1.3, Math.abs(e)), 1.15)
      el.style.transform = `translate3d(${d * gap - k * fw * .16}px,0,${-Math.abs(k) * fw * .42}px) rotateY(${-k * 58}deg)`
      el.style.opacity = 1 - clamp(Math.abs(d) - .9, 0, .5) * 2
      if (live && vids[i].paused) { if (!vids[i].src) vids[i].src = vids[i].dataset.src; play(vids[i]) }
    })
    const c = clamp(Math.round(pos), 0, FILMS.length - 1)
    if (c !== cur) { cur = c; num.textContent = pad(c + 1) }
    infos.forEach((el, i) => { const o = pos < 0 && i === 0 ? smooth(1 + pos * 1.6) : clamp(1 - Math.abs(i - pos) * 2.6); el.style.opacity = o; el.style.transform = `translateY(${(i - pos) * 40}px)`; el.style.pointerEvents = o > .6 ? 'auto' : 'none'; el.style.visibility = o < .02 ? 'hidden' : 'visible' })
  }
  const n = FILMS.length, o = { rise: 0 }
  // first film already travels in while the section rises
  gsap.to(o, { rise: 1, ease: 'none', onUpdate() { if (o.rise < 1) { pos = -.75 * (1 - smooth(o.rise)); draw() } }, scrollTrigger: { trigger: root, start: 'top bottom', end: 'top top', scrub: true } })
  story('work', LEN.work, t => {
    if (t <= 0) { if (o.rise >= 1) { pos = 0; draw() } return }
    const s = clamp(t / LEN.work) * n - .5, i = Math.floor(clamp(s, 0, n - 1)), f = clamp(s, 0, n - 1) - i
    pos = i + smooth((f - .22) / .56); draw()
  })
  let frame = 0
  gsap.ticker.add(() => { if (!live || ++frame % 2) return; vids.forEach((v, i) => { if (!v.paused && v.readyState > 1) ctx[i].drawImage(v, 0, 0, 320, 180) }) })
  whileVisible('work', a => { live = a; a ? draw() : vids.forEach(v => v.pause()) })
  addEventListener('resize', draw); draw()
}
