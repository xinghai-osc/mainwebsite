import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 5000, suffix: '+', label: '服务企业与开发者' },
  { value: 120, suffix: '+', label: '自研技术专利' },
  { value: 30, suffix: '+', label: '城市与算力节点' },
  { value: 99.99, suffix: '%', label: '平台服务可用性', decimals: 2 },
]

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      <span className="text-cyan-300">{suffix}</span>
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative border-y border-white/8 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative px-2 text-center lg:text-left"
            >
              <p className="mb-4 text-[10px] tracking-[0.35em] text-slate-500">{s.label}</p>
              <p className="text-5xl font-black tracking-tight text-white md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              {i > 0 && (
                <span className="absolute left-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-white/8 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
