import * as THREE from 'three'
import { gsap, $, ScrollTrigger, STATIC, isPhone, VH, play } from './util.js'

const FILMS = ['supply', 'codeexplain', 'sign']
export function heroIntro() {
  document.documentElement.classList.remove('loading')
  if (STATIC) return
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero-l .mask>span', { yPercent: 115, duration: 1.4, stagger: .14 }, .35)
    .from('.pw', { y: 90, autoAlpha: 0, duration: 1.7 }, .1)
    .from('.pw-rim', { opacity: 0, duration: 1.6 }, .9)
    .from('.hi', { autoAlpha: 0, y: 14, duration: 1 }, .45)
    .from(['.hero-l .pill', '.quote'], { autoAlpha: 0, y: 26, duration: 1.2, stagger: .15 }, 1.05)
}
export function hero() {
  const canvas = $('.ring'), phone = isPhone()
  let renderer
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { return }
  const scene = new THREE.Scene(), ring = new THREE.Group(), cam = new THREE.PerspectiveCamera(50, 1, .1, 60)
  scene.add(ring)
  const R = 10, N = 8, arc = (Math.PI * 2 / N) * .93, h = 5
  const names = phone ? FILMS.slice(0, 2) : FILMS
  const loader = new THREE.TextureLoader()
  const mats = names.map(n => {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true,
      uniforms: { map: { value: null }, on: { value: 0 }, asp: { value: arc * R / h } },
      vertexShader: 'varying vec2 u;varying float d;void main(){u=vec2(1.-uv.x,uv.y);vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}',
      fragmentShader: `uniform sampler2D map;uniform float on,asp;varying vec2 u;varying float d;
        void main(){vec2 q=(abs(u-.5)-.5)*vec2(asp,1.)+.035;float r=length(max(q,0.))-.035;float a=1.-smoothstep(-.004,.004,r);
        vec2 t=vec2((u.x-.5)*asp/1.7778+.5,u.y);vec3 c=mix(vec3(.066,.078,.105),texture2D(map,t).rgb,on);
        gl_FragColor=vec4(c*mix(.95,.68,smoothstep(8.,14.,d)),a);}` })
    loader.load(`./media/${n}.webp`, t => { if (!m.live) { m.uniforms.map.value = t; m.uniforms.on.value = 1; if (STATIC) draw() } })
    return m
  })
  const vids = STATIC ? [] : names.map((n, i) => {
    const v = document.createElement('video')
    Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: `./media/${n}${phone ? '-sm' : ''}.mp4` })
    v.playbackRate = v.defaultPlaybackRate = 1.35
    v.addEventListener('playing', () => { mats[i].live = true; mats[i].uniforms.map.value = new THREE.VideoTexture(v); mats[i].uniforms.on.value = 1 }, { once: true })
    return v
  })
  for (let i = 0; i < N; i++) {
    const g = new THREE.CylinderGeometry(R, R, h, 36, 1, true, -arc / 2, arc), m = new THREE.Mesh(g, mats[i % mats.length])
    m.rotation.y = i * Math.PI * 2 / N; ring.add(m)
  }
  ring.rotation.y = .3
  const size = () => {
    const w = canvas.clientWidth, hh = canvas.clientHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 1.75)); renderer.setSize(w, hh, false)
    cam.aspect = w / hh; cam.fov = w < hh ? 62 : 50; cam.position.set(0, 0, 3.6); cam.setViewOffset(w, hh, 0, hh * .09, w, hh); cam.updateProjectionMatrix(); draw()
  }
  function draw() { renderer.render(scene, cam) }
  new ResizeObserver(size).observe(canvas); size()
  if (STATIC) return
  let on = null
  const tick = (t, dt) => { if (!on) return; ring.rotation.y += dt * .000085; cam.rotation.z = Math.sin(t * .25) * .012; draw() }
  gsap.ticker.add(tick)
  const set = s => { s = s && !document.hidden; if (s === on) return; on = s; vids.forEach(v => s ? play(v) : v.pause()) }
  const st = ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: () => '+=' + VH() * 1.27, onToggle: s => set(s.isActive || scrollY <= 1), onRefresh: s => set(s.isActive || scrollY <= 1) })
  document.addEventListener('visibilitychange', () => set(st.isActive || scrollY <= 1))
  set(scrollY < VH() * 1.27)
}
