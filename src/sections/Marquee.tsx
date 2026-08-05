const words = ['通用大模型', '智能算力', '视觉智能', '智能体', '原生多模态', '端云协同']

export default function Marquee() {
  const row = [...words, ...words, ...words]
  return (
    <div className="relative overflow-hidden border-y border-white/8 py-6">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {row.map((w, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="px-8 text-sm font-medium tracking-[0.35em] text-slate-500">{w}</span>
                <span className="text-cyan-300/50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
