import { useEffect, useRef } from 'react'

/**
 * 星河粒子特效画布
 * - 背景星空：多层视差 + 闪烁
 * - 银河光带：沿对角线分布的高密粒子，缓慢流动
 * - 流星：随机划过的彗星轨迹
 * - 鼠标视差：不同图层随鼠标轻微偏移
 */

interface Star {
  x: number
  y: number
  r: number
  baseAlpha: number
  twinkleSpeed: number
  twinklePhase: number
  layer: number // 0 远 1 中 2 近
  hue: number
}

interface RiverParticle {
  t: number // 沿银河带的位置 0-1
  offset: number // 垂直于带的偏移（高斯）
  r: number
  alpha: number
  hue: number
  speed: number
  driftPhase: number
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  len: number
}

function gaussRand() {
  // Box-Muller 近似
  return (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2
}

export default function StarRiverCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let raf = 0
    let stars: Star[] = []
    let river: RiverParticle[] = []
    let meteors: Meteor[] = []
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function buildScene() {
      width = canvas!.clientWidth
      height = canvas!.clientHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = width * height
      const starCount = Math.min(520, Math.floor(area / 3200))
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        baseAlpha: Math.random() * 0.55 + 0.25,
        twinkleSpeed: Math.random() * 1.6 + 0.4,
        twinklePhase: Math.random() * Math.PI * 2,
        layer: Math.random() < 0.5 ? 0 : Math.random() < 0.75 ? 1 : 2,
        hue: [200, 210, 220, 190, 230, 45][Math.floor(Math.random() * 6)],
      }))

      const riverCount = Math.min(900, Math.floor(area / 1500))
      river = Array.from({ length: riverCount }, () => {
        const big = Math.random() < 0.06
        return {
          t: Math.random(),
          offset: gaussRand() * (big ? 0.045 : 0.085),
          r: big ? Math.random() * 1.8 + 1.2 : Math.random() * 1.1 + 0.25,
          alpha: big ? Math.random() * 0.5 + 0.4 : Math.random() * 0.35 + 0.08,
          hue: Math.random() < 0.75 ? 195 + Math.random() * 35 : 255 + Math.random() * 25,
          speed: 0.00016 + Math.random() * 0.0003,
          driftPhase: Math.random() * Math.PI * 2,
        }
      })
    }

    function riverPoint(t: number, offset: number, time: number) {
      // 银河带：从左上到右下的贝塞尔曲线
      const p0 = { x: -0.12 * width, y: 0.28 * height }
      const p1 = { x: 0.38 * width, y: 0.08 * height }
      const p2 = { x: 0.62 * width, y: 0.86 * height }
      const p3 = { x: 1.12 * width, y: 0.62 * height }
      const u = 1 - t
      const x =
        u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x
      const y =
        u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
      // 切线法线方向做垂直偏移
      const dx =
        3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x)
      const dy =
        3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y)
      const len = Math.hypot(dx, dy) || 1
      const nx = -dy / len
      const ny = dx / len
      const bandWidth = Math.min(width, height) * 0.9
      const wobble = Math.sin(time * 0.25 + t * 8) * 0.008
      return { x: x + nx * (offset + wobble) * bandWidth, y: y + ny * (offset + wobble) * bandWidth }
    }

    let lastMeteor = 0
    function spawnMeteor(now: number) {
      if (now - lastMeteor < 2600 + Math.random() * 4200) return
      lastMeteor = now
      const angle = Math.PI * (0.72 + Math.random() * 0.18) // 朝左下
      const speed = 7 + Math.random() * 5
      meteors.push({
        x: width * (0.35 + Math.random() * 0.65),
        y: height * Math.random() * 0.4,
        vx: Math.cos(angle) * speed,
        vy: -Math.sin(angle) * speed,
        life: 0,
        maxLife: 55 + Math.random() * 30,
        len: 90 + Math.random() * 90,
      })
    }

    let time = 0
    function frame(now: number) {
      time += reducedMotion ? 0.002 : 0.016
      ctx!.clearRect(0, 0, width, height)

      const mx = (mouse.current.x - 0.5) * 2
      const my = (mouse.current.y - 0.5) * 2

      // —— 银河光带底层辉光 ——
      const glow = riverPoint(0.5, 0, time)
      const g = ctx!.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, Math.min(width, height) * 0.55)
      g.addColorStop(0, 'rgba(72, 138, 255, 0.09)')
      g.addColorStop(0.5, 'rgba(96, 122, 255, 0.045)')
      g.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx!.fillStyle = g
      ctx!.fillRect(0, 0, width, height)

      // —— 银河粒子 ——
      const parR = 8
      for (const p of river) {
        p.t += p.speed * (reducedMotion ? 0.15 : 1)
        if (p.t > 1) p.t -= 1
        const pos = riverPoint(p.t, p.offset + Math.sin(time * 0.6 + p.driftPhase) * 0.004, time)
        const px = pos.x + mx * parR
        const py = pos.y + my * parR
        const fade = Math.sin(Math.PI * p.t) // 两端淡出
        const shimmer = 0.75 + 0.25 * Math.sin(time * 1.4 + p.driftPhase)
        const a = p.alpha * fade * shimmer
        if (a <= 0.01) continue
        ctx!.beginPath()
        ctx!.fillStyle = `hsla(${p.hue}, 90%, ${p.r > 1.2 ? 82 : 72}%, ${a})`
        ctx!.arc(px, py, p.r, 0, Math.PI * 2)
        ctx!.fill()
      }

      // —— 背景星空（视差分层 + 闪烁）——
      for (const s of stars) {
        const depth = [4, 10, 20][s.layer]
        const px = s.x + mx * depth
        const py = s.y + my * depth
        const tw = 0.55 + 0.45 * Math.sin(time * s.twinkleSpeed + s.twinklePhase)
        const a = s.baseAlpha * tw
        ctx!.beginPath()
        ctx!.fillStyle = `hsla(${s.hue}, ${s.hue === 45 ? 70 : 85}%, ${s.hue === 45 ? 72 : 84}%, ${a})`
        ctx!.arc(px, py, s.r, 0, Math.PI * 2)
        ctx!.fill()
        // 亮星十字光芒
        if (s.layer === 2 && s.r > 1.1) {
          ctx!.strokeStyle = `hsla(${s.hue}, 90%, 85%, ${a * 0.35})`
          ctx!.lineWidth = 0.6
          const L = s.r * 5 * tw
          ctx!.beginPath()
          ctx!.moveTo(px - L, py)
          ctx!.lineTo(px + L, py)
          ctx!.moveTo(px, py - L)
          ctx!.lineTo(px, py + L)
          ctx!.stroke()
        }
      }

      // —— 流星 ——
      if (!reducedMotion) spawnMeteor(now)
      meteors = meteors.filter((m) => m.life < m.maxLife)
      for (const m of meteors) {
        m.life++
        m.x += m.vx
        m.y += m.vy
        const progress = m.life / m.maxLife
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85
        const tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.len
        const tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.len
        const grad = ctx!.createLinearGradient(m.x, m.y, tailX, tailY)
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * alpha})`)
        grad.addColorStop(0.25, `rgba(160, 200, 255, ${0.55 * alpha})`)
        grad.addColorStop(1, 'rgba(160, 200, 255, 0)')
        ctx!.strokeStyle = grad
        ctx!.lineWidth = 1.6
        ctx!.lineCap = 'round'
        ctx!.beginPath()
        ctx!.moveTo(m.x, m.y)
        ctx!.lineTo(tailX, tailY)
        ctx!.stroke()
        ctx!.beginPath()
        ctx!.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx!.arc(m.x, m.y, 1.5, 0, Math.PI * 2)
        ctx!.fill()
      }

      raf = requestAnimationFrame(frame)
    }

    function onMouse(e: MouseEvent) {
      mouse.current.x = e.clientX / window.innerWidth
      mouse.current.y = e.clientY / window.innerHeight
    }

    buildScene()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', buildScene)
    window.addEventListener('mousemove', onMouse)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', buildScene)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
