const DURATION = 3500

function wavyCirclePath(cx: number, cy: number, radius: number, progress: number): string {
  if (radius <= 0) return 'M0 0Z'

  const points = 100
  const ampScale = Math.sin(progress * Math.PI)
  const wave1Amp = Math.min(radius * 0.07, 35) * ampScale
  const wave2Amp = Math.min(radius * 0.035, 18) * ampScale
  const wave3Amp = Math.min(radius * 0.018, 9) * ampScale
  const phase = progress * 5

  let d = ''
  for (let i = 0; i <= points; i++) {
    const a = (i / points) * Math.PI * 2
    const wobble =
      wave1Amp * Math.sin(a * 7 + phase) +
      wave2Amp * Math.sin(a * 11 - phase * 0.7) +
      wave3Amp * Math.sin(a * 17 + phase * 1.3)
    const r = radius + wobble
    const px = cx + r * Math.cos(a)
    const py = cy + r * Math.sin(a)
    d += (i === 0 ? 'M' : 'L') + px.toFixed(1) + ' ' + py.toFixed(1)
  }
  return d + 'Z'
}

export async function runThemeWave(button: HTMLButtonElement, update: () => void) {
  const root = document.documentElement

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }

  if (!document.startViewTransition || !CSS.supports('clip-path', 'path("M0 0Z")')) {
    update()
    return
  }

  const rect = button.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const endRadius =
    Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 50

  root.classList.add('theme-toggling')
  root.style.setProperty('--theme-toggle-duration', DURATION + 'ms')

  const style = document.createElement('style')

  try {
    style.textContent = '.theme-toggling::view-transition-new(root){clip-path:path("M0 0Z")}'
    document.head.append(style)
    const mask = (style.sheet!.cssRules[0] as CSSStyleRule).style

    const transition = document.startViewTransition(update)
    let frame = 0
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const skip = () => transition.skipTransition()
    motion.addEventListener('change', skip)
    window.addEventListener('resize', skip)

    try {
      await transition.ready

      await new Promise<void>(resolve => {
        const start = performance.now()
        function paint(now: number) {
          const progress = Math.min(1, (now - start) / DURATION)
          const eased = 1 - Math.pow(1 - progress, 3)
          const radius = endRadius * eased
          mask.clipPath = `path("${wavyCirclePath(x, y, radius, progress)}")`
          if (progress >= 1 || document.hidden) resolve()
          else frame = requestAnimationFrame(paint)
        }
        frame = requestAnimationFrame(paint)
      })

      cancelAnimationFrame(frame)
      await transition.finished
    } finally {
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', skip)
      window.removeEventListener('resize', skip)
    }
  } finally {
    update()
    style.remove()
    root.classList.remove('theme-toggling')
    root.style.removeProperty('--theme-toggle-duration')
  }
}
