/* =========================================================
   neon-cursor.js: glowing neon trail that follows the mouse.
   Effect by Kevin Levron (threejs-toys), the same one as the
   CodePen "Neon Cursor" by soju22.

   Load it with type="module" (it uses import):
   <script type="module" src="neon-cursor.js"></script>
   ========================================================= */
import { neonCursor } from 'https://unpkg.com/threejs-toys@0.0.8/build/threejs-toys.module.cdn.min.js'

// Only run with a real mouse (not on phones and tablets), and skip it
// for visitors whose device is set to reduce motion.
const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (hasMouse && !reduceMotion) {
  // A see-through layer over the whole window.
  // pointer-events: none  -> you can still click everything under it
  // mix-blend-mode: screen -> the black background disappears, only the glow shows
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText =
    'position:fixed;inset:0;width:100vw;height:100vh;' +
    'z-index:9999;pointer-events:none;mix-blend-mode:screen;'
  document.body.appendChild(canvas)

  neonCursor({
    canvas,
    resize: 'window',
    // Glow settings. radius1 = thickness of the bright line,
    // radius2 = size of the soft glow around it. Bigger numbers = bigger
    // glow; around 30 starts to tint the whole page purple.
    shaderPoints: 16,
    curvePoints: 80,
    curveLerp: 0.5,
    radius1: 5,
    radius2: 12,
    velocityTreshold: 10,
    sleepRadiusX: 100,
    sleepRadiusY: 100,
    sleepTimeCoefX: 0.0025,
    sleepTimeCoefY: 0.0025
  })

  // The layer ignores the mouse so your links still work,
  // so pass mouse movements along to it by hand.
  window.addEventListener('pointermove', (e) => {
    if (e.target === canvas) return // skip the copy we just sent
    canvas.dispatchEvent(new PointerEvent('pointermove', e))
  })
  document.documentElement.addEventListener('mouseleave', () => {
    canvas.dispatchEvent(new PointerEvent('pointerleave'))
  })
}
