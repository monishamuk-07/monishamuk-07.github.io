import { gsap, $, STATIC, ScrollTrigger, VH, clamp, isPhone } from './util.js'
// The photo itself is never altered: depth, light and motion come from layers around it.
export function portrait() {
  if (STATIC) return
  const w = $('.pw'), body = $('.pw-body'), light = $('.pw-light'), pink = $('.pw-rim.p'), blue = $('.pw-rim.b'), halo = $('.pw-halo'), frame = $('.frame div'), fimg = $('.frame img')
  const to = { x: 0, y: 0 }, at = { x: 0, y: 0 }, k = isPhone() ? .6 : 1
  let last = -9, now = 0, out = 0
  const aim = e => { to.x = clamp(e.clientX / innerWidth * 2 - 1, -1, 1); to.y = clamp(e.clientY / innerHeight * 2 - 1, -1, 1); last = now }
  addEventListener('pointermove', aim, { passive: true }); addEventListener('pointerdown', aim, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => { last = -9 })
  // as the next section climbs, the portrait leans in and sinks
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: () => '+=' + VH() * 1.27, scrub: true, onUpdate: s => { out = s.progress }, onRefresh: s => { out = s.progress } })
  gsap.ticker.add((t, dt) => {
    now = t
    if (t - last > 2.5) { to.x = Math.sin(t * .55) * .6; to.y = Math.sin(t * .4 + 1) * .4 } // drifts on its own when nobody is pointing
    const e = 1 - Math.exp(-dt / 260); at.x += (to.x - at.x) * e; at.y += (to.y - at.y) * e
    const { x, y } = at
    if (out < 1) {
      const breathe = Math.sin(t * 1.15)
      body.style.transform = `translate3d(${x * 16 * k}px,${6 + y * 6 + out * 60}px,0) rotateY(${x * 7 * k}deg) rotateX(${-y * 2.4 * k}deg) scale(${1.035 + breathe * .005 + out * .07})`
      pink.style.transform = `translate3d(${-5 - x * 8 * k}px,${-3 - y * 4}px,0)`
      blue.style.transform = `translate3d(${5 - x * 8 * k}px,${-3 - y * 4}px,0)`
      halo.style.transform = `translate3d(${-x * 46 * k}px,${-y * 26}px,0) scale(${1 + breathe * .03})`
      light.style.transform = `translate3d(${-x * 7}%,0,0)`
    } else if (frame.getBoundingClientRect().width) {
      const r = frame.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return
      frame.style.transform = `perspective(1000px) rotateY(${x * 6 * k}deg) rotateX(${-y * 4 * k}deg)`
      fimg.style.transform = `translate3d(${x * 9 * k}px,${3 + y * 3}px,0) scale(1.0)`
    }
  })
}
