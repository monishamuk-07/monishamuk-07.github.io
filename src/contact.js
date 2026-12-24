import { gsap, $, $$, STATIC } from './util.js'
import { LINKS } from './content.js'
export function contact() {
  $$('[data-link]').forEach(a => { a.href = LINKS[a.dataset.link] })
  const b = $('.mail'), toast = $('.toast'); let id
  $('span', b).textContent = LINKS.email; b.setAttribute('aria-label', `Copy email address ${LINKS.email}`)
  b.onclick = async () => {
    let ok = true
    try { await navigator.clipboard.writeText(LINKS.email) } catch {
      const t = document.createElement('textarea'); t.value = LINKS.email; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove()
    }
    toast.textContent = ok ? 'Email copied' : 'Copy failed, select the address instead'; toast.classList.add('on'); clearTimeout(id); id = setTimeout(() => toast.classList.remove('on'), 2200)
  }
  $('.copy').textContent = `© ${new Date().getFullYear()} Monisha Mukherjee`
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const tick = () => { $('.time').textContent = `India ${f.format(new Date())}` }; tick(); setInterval(tick, 1000)
  if (!STATIC) gsap.from('.c-mid>*', { y: 70, opacity: 0, stagger: .1, ease: 'power2.out', scrollTrigger: { trigger: '#contact', start: 'top 60%', end: 'top top', scrub: true } })
}
