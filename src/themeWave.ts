const DURATION = 1400
const CELL = 24

function pixelDissolve(width: number, height: number) {
  const cols = Math.ceil(width / CELL)
  const rows = Math.ceil(height / CELL)
  const maxDiag = cols + rows - 2 || 1
  const full = `M0 0H${width}V${height}H0Z`

  const arrivals = new Float32Array(cols * rows)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const diag = (cols - 1 - c) + r
      const base = diag / maxDiag
      const seed = Math.imul((c + 1) * 0x9e3779b9, (r + 1) * 0x517cc1b7)
      const noise = ((seed >>> 0) / 0x100000000 - 0.5) * 0.25
      arrivals[r * cols + c] = base + noise
    }
  }

  return function pathAt(threshold: number): string {
    if (threshold > 1.15) return full
    if (threshold < -0.15) return 'M0 0Z'

    const cmds: string[] = []
    for (let r = 0; r < rows; r++) {
      let runStart = -1
      const y = r * CELL
      const cellH = Math.min(CELL, height - y)
      for (let c = 0; c <= cols; c++) {
        const on = c < cols && arrivals[r * cols + c] <= threshold
        if (on && runStart < 0) {
          runStart = c
        } else if (!on && runStart >= 0) {
          const x = runStart * CELL
          const w = Math.min((c - runStart) * CELL, width - x)
          cmds.push(`M${x} ${y}h${w}v${cellH}h-${w}Z`)
          runStart = -1
        }
      }
    }
    return cmds.join('') || 'M0 0Z'
  }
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

  const width = window.innerWidth
  const height = window.innerHeight
  const pathAt = pixelDissolve(width, height)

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
          const t = Math.min(1, (now - start) / DURATION)
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
          const threshold = eased * 1.3 - 0.15
          mask.clipPath = `path("${pathAt(threshold)}")`
          if (t >= 1 || document.hidden) resolve()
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
