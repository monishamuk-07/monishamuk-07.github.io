import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import '@fontsource-variable/inter-tight/wght.css'
import '@fontsource/space-mono/400.css'
import '@fontsource/mrs-saint-delafield/400.css'
import 'lenis/dist/lenis.css'
import './style.css'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, $, $$, STATIC, VH, LEN } from './util.js'
import { transitions } from './transitions.js'
import { hero, heroIntro } from './hero.js'
import { portrait } from './portrait.js'
import { code } from './code.js'
import { door, aboutOpen, panelFull } from './door.js'
import { work } from './work.js'
import { projects } from './projects.js'
import { skills } from './skills.js'
import { journey } from './journey.js'
import { recognition } from './recognition.js'
import { contact } from './contact.js'

const html = document.documentElement
let lenis = null
if (STATIC) html.classList.add('static')
else {
  lenis = new Lenis({ lerp: .1, anchors: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
}
// Jump to a point inside a pinned section, measured in screens after it lands
const MARK = { about: ['why', 3.7], work: ['work', .3], projects: ['projects', .3], skills: ['skills', .3], journey: ['journey', .1], contact: ['contact', 0], hero: ['hero', 0] }
function goTo(id, at = 0) {
  const s = $('#' + id)
  if (STATIC) return (id === 'why' ? $('.about') : s).scrollIntoView()
  lenis.scrollTo(s.offsetTop + at * VH(), { duration: 1.8, force: true, easing: t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2 })
}
transitions(); hero(); portrait(); door(); work(lenis); projects(goTo); skills(); journey(); recognition(); contact(); code()

const burger = $('.burger'), menu = o => { html.classList.toggle('menu', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu' }
burger.onclick = () => menu(!html.classList.contains('menu'))
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false) })
$$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); menu(false); goTo(...MARK[a.dataset.go]) }))

// Top bar turns black over the blue and white sections
const scenes = $$('.scene').reverse()
const nav = () => {
  const s = scenes.find(x => x.getBoundingClientRect().top <= 34)?.id
  let dark = s === 'skills' || s === 'journey'
  if (s === 'why') dark = STATIC ? $('.about').getBoundingClientRect().top < 34 : aboutOpen() || panelFull()
  html.dataset.nav = dark ? 'dark' : 'light'
}
STATIC ? addEventListener('scroll', nav, { passive: true }) : gsap.ticker.add(nav)
nav()
document.fonts.ready.then(() => { ScrollTrigger.refresh(); requestAnimationFrame(heroIntro) })
if (import.meta.env.DEV) window.__p = { lenis, LEN, VH, goTo, ScrollTrigger }
