import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const products = [
  {
    no: '01',
    name: '星瀚',
    en: 'XingHan',
    sub: '通用大模型体系',
    desc: '文本、图像、音视频统一建模，理解与生成长链路贯通。',
  },
  {
    no: '02',
    name: '星澜',
    en: 'XingLan',
    sub: '智能算力云',
    desc: '万卡级异构算力池，训练与推理一体化调度。',
  },
  {
    no: '03',
    name: '星瞳',
    en: 'XingTong',
    sub: '视觉智能平台',
    desc: '面向城市与工业的视觉感知，端云协同部署。',
  },
  {
    no: '04',
    name: '星链',
    en: 'XingLian',
    sub: '智能体应用矩阵',
    desc: '多智能体协同编排，面向创作与办公场景。',
  },
]

export default function Products() {
  return (
    <section id="products" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-20 md:flex md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-cyan-300/60" />
              <span className="text-[11px] font-medium tracking-[0.45em] text-cyan-200/80">PRODUCTS</span>
            </div>
            <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">产品</h2>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-500 md:mt-0">
            一套模型底座、一朵算力云、一双眼睛、一群智能体。
          </p>
        </motion.div>

        <div className="grid gap-x-16 md:grid-cols-2">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group border-t border-white/10 py-10 md:py-12"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums tracking-widest text-slate-600">{p.no}</span>
                    <h3 className="text-3xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-200 md:text-4xl">
                      {p.name}
                      <span className="ml-3 text-lg font-medium tracking-wider text-slate-500 md:text-xl">
                        {p.en}
                      </span>
                    </h3>
                  </div>
                  <p className="mt-4 text-xs font-medium tracking-[0.3em] text-cyan-300/80">{p.sub}</p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">{p.desc}</p>
                </div>
                <a
                  href="#products"
                  aria-label={`了解${p.name}`}
                  className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 text-slate-400 transition-all duration-300 group-hover:border-cyan-300/60 group-hover:bg-cyan-300 group-hover:text-black"
                >
                  <ArrowRight size={17} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="border-t border-white/10" />
      </div>
    </section>
  )
}
