import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/8 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-cyan-300/60" />
          <span className="text-[11px] font-medium tracking-[0.45em] text-cyan-200/80">ABOUT</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-4xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl"
        >
          技术的意义，
          <br />
          在于<span className="text-cyan-300">抵达</span>。
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-16 grid gap-12 md:grid-cols-2"
        >
          <p className="max-w-md text-sm leading-loose text-slate-400 md:text-base">
            星海涌智是一家人工智能科技公司，专注通用大模型、智能算力与视觉智能的自主研发。
            总部位于武汉光谷，在北京、上海、深圳、成都设有研发与服务中心。
          </p>
          <div className="flex flex-col items-start gap-8 md:items-end">
            <div className="text-left md:text-right">
              <p className="text-[10px] tracking-[0.35em] text-slate-600">商务与合作</p>
              <a
                href="mailto:contact@xinghai.ai"
                className="mt-3 block text-xl font-bold text-white transition-colors hover:text-cyan-200 md:text-2xl"
              >
                contact@xinghai.ai
              </a>
            </div>
            <a
              href="mailto:contact@xinghai.ai"
              className="group inline-flex items-center gap-3 border border-white/25 px-8 py-4 text-sm font-bold tracking-widest text-white transition-all duration-300 hover:border-cyan-300 hover:text-cyan-200"
            >
              与我们同行
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
