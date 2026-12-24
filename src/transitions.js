import { gsap, ScrollTrigger, $, $$, LEN, STATIC } from './util.js'
// Curved rise: every scene after the hero carries an arc on its top edge and,
// as it climbs, pushes the scene underneath back (.92) and darkens it.
export function transitions() {
  if (STATIC) return
  const scenes = $$('.scene')
  scenes.forEach((s, i) => {
    s.style.zIndex = i + 1
    s.style.setProperty('--len', LEN[s.id])
    if (!i) return
    const stage = $('.stage', s)
    stage.insertAdjacentHTML('afterbegin', '<svg class="arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,100 C22,-5 78,-5 100,100 Z"/><path class="rim" d="M0,100 C22,-5 78,-5 100,100"/></svg>')
  })
  scenes.forEach((s, i) => {
    const stage = $('.stage', s)
    ScrollTrigger.create({ trigger: s, start: 'top top', end: () => '+=' + (s.offsetHeight - stage.offsetHeight), pin: stage, pinSpacing: false, invalidateOnRefresh: true })
    if (!i) return
    gsap.fromTo($('.sink', scenes[i - 1]), { scale: 1, '--dark': 0 }, { scale: .92, '--dark': .72, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: s, start: 'top bottom+=10%', end: 'top top', scrub: true } })
  })
}
