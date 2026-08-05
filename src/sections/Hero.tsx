import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-36 md:px-8">
        {/* 顶部小标签 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-cyan-300/70" />
          <span className="text-[11px] font-medium tracking-[0.45em] text-cyan-200/80">
            XINGHAI AI · 人工智能科技公司
          </span>
        </motion.div>

        {/* 主标题 */}
        <h1 className="font-black leading-[0.98] tracking-tight">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[clamp(3.8rem,11vw,9.5rem)] text-white"
          >
            聚星成海
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-outline-cyan block text-[clamp(3.8rem,11vw,9.5rem)]"
          >
            涌智未来
          </motion.span>
        </h1>

        {/* 副文案 */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-12 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
        >
          自研通用大模型与智能算力底座。
          <br />
          从模型到应用，解决真实的产业问题。
        </motion.p>

        {/* 按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <a
            href="#products"
            className="group inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-bold tracking-widest text-black transition-colors duration-300 hover:bg-cyan-200"
          >
            了解产品
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#about"
            className="text-sm font-medium tracking-widest text-slate-300 underline decoration-white/30 underline-offset-8 transition-colors hover:text-cyan-200 hover:decoration-cyan-300"
          >
            联系我们
          </a>
        </motion.div>
      </div>

      {/* 右侧竖排英文 */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-[10px] tracking-[0.6em] text-slate-600 [writing-mode:vertical-rl] lg:block"
      >
        REACH FOR THE STARS — SINCE 2023
      </motion.span>

      {/* 底部信息条 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute inset-x-0 bottom-0 border-t border-white/8"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-[11px] tracking-[0.25em] text-slate-500 md:px-8">
          <span>WUHAN · CHINA</span>
          <span className="hidden md:inline">SCROLL ↓</span>
          <span>EST. 2023</span>
        </div>
      </motion.div>
    </section>
  )
}
