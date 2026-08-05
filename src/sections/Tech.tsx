import { motion } from 'framer-motion'

const techs = [
  {
    no: 'T·01',
    title: '原生多模态',
    desc: '从架构源头打通文本、图像与音视频，理解与生成同频。',
  },
  {
    no: 'T·02',
    title: '高效算力调度',
    desc: '自研异构集群调度引擎，千卡互联，弹性伸缩。',
  },
  {
    no: 'T·03',
    title: '端云协同推理',
    desc: '云端大模型与终端轻量模型协同，低时延、低成本。',
  },
  {
    no: 'T·04',
    title: '安全可信体系',
    desc: '覆盖数据、训练、推理全生命周期的安全护栏。',
  },
]

export default function Tech() {
  return (
    <section id="tech" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-cyan-300/60" />
            <span className="text-[11px] font-medium tracking-[0.45em] text-cyan-200/80">TECHNOLOGY</span>
          </div>
          <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">技术</h2>
        </motion.div>

        <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {techs.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group border-t border-white/10 pt-7"
            >
              <span className="text-[10px] tabular-nums tracking-[0.3em] text-slate-600">{t.no}</span>
              <h3 className="mt-4 text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-200">
                {t.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{t.desc}</p>
              <span className="mt-6 block h-px w-8 bg-white/20 transition-all duration-500 group-hover:w-full group-hover:bg-cyan-300/60" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
