import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
export { gsap, ScrollTrigger }
export const STATIC = matchMedia('(prefers-reduced-motion: reduce)').matches
export const isPhone = () => matchMedia('(max-width:760px),(max-width:1000px) and (orientation:portrait)').matches
export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const pad = n => String(n).padStart(2, '0')
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t) }
// one "screen" of scroll = the pinned stage height
export const VH = () => $('.stage').offsetHeight || innerHeight

export const TAIL = .27 // the next curve climbs in during this extra stretch
// Scroll length of each pinned story, in screens (the rise of the next section is extra)
export const LEN = { hero: 0, why: 6, work: 3.2, projects: 4.5, skills: 1.1, journey: 4.2, recognition: 3.2, contact: 0 }

// Scrubbed timeline measured in screens: t=0 when the scene is fully up.
export function story(id, dur, onUpdate) {
  const scene = $('#' + id)
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: scene, start: 'top top', end: () => '+=' + dur * VH(), scrub: true, invalidateOnRefresh: true, onRefresh: () => onUpdate?.(tl?.time() ?? 0) },
    onUpdate: () => onUpdate?.(tl.time()),
  })
  tl.to({}, { duration: dur }, 0)
  return tl
}
// Calls fn(true/false) as the scene comes on and goes off screen (incl. being covered)
export function whileVisible(id, fn, until = 1) {
  const scene = $('#' + id)
  if (STATIC) return fn(true)
  return ScrollTrigger.create({ trigger: scene, start: 'top bottom+=26%', end: () => '+=' + ((LEN[id] + 1 + until) * VH() + innerHeight * .53), onToggle: s => fn(s.isActive), onRefresh: s => fn(s.isActive) })
}
export const play = v => { v.play()?.catch(() => {}) }
