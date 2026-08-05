import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const news = [
  {
    date: '2026.07',
    tag: '发布',
    title: '星瀚 X2 多模态大模型发布',
    desc: '图文交错推理，理解与生成长链路贯通。',
  },
  {
    date: '2026.06',
    tag: '算力',
    title: '星澜智算中心二期集群点亮',
    desc: '万卡级异构算力池，训练推理一体调度。',
  },
  {
    date: '2026.05',
    tag: '合作',
    title: '与多所高校共建前沿联合实验室',
    desc: '围绕智能体协同与高效推理，开放算力与数据。',
  },
  {
    date: '2026.04',
    tag: '落地',
    title: '星瞳视觉平台进入三十座城市',
    desc: '交通、园区、制造三大场景规模化部署。',
  },
]

export default function News() {
  return (
    <section id="news" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-cyan-300/60" />
            <span className="text-[11px] font-medium tracking-[0.45em] text-cyan-200/80">NEWS</span>
          </div>
          <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">动态</h2>
        </motion.div>

        <div className="border-b border-white/10">
          {news.map((n, i) => (
            <motion.a
              key={n.title}
              href="#news"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-t border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.02] md:gap-10 md:py-9"
            >
              <span className="w-20 text-xs tabular-nums tracking-widest text-slate-500 md:text-sm">
                {n.date}
              </span>
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-cyan-200 md:text-2xl">
                  {n.title}
                  <span className="ml-4 hidden align-middle text-[10px] font-normal tracking-[0.3em] text-slate-500 md:inline">
                    {n.tag}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm text-slate-500 transition-all duration-300 group-hover:translate-x-2">
                  {n.desc}
                </p>
              </div>
              <ArrowUpRight
                size={20}
                className="text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
