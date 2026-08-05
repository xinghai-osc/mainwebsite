const columns = [
  {
    title: '产品',
    links: ['星瀚大模型', '星澜算力云', '星瞳视觉平台', '星链智能体'],
  },
  {
    title: '技术',
    links: ['原生多模态', '算力调度', '端云协同', '安全可信'],
  },
  {
    title: '公司',
    links: ['关于我们', '最新动态', '加入星海', '联系方式'],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#030408]/90 py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <p className="text-xl font-black tracking-tight text-white">星海涌智</p>
            <p className="mt-2 text-[10px] tracking-[0.4em] text-slate-600">XINGHAI AI</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-500">
              聚星成海，涌智未来。
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-6 text-[10px] font-semibold tracking-[0.35em] text-slate-500">
                {col.title}
              </h4>
              <ul className="space-y-3.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#home" className="text-sm text-slate-400 transition-colors hover:text-cyan-200">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-8 text-[11px] tracking-wider text-slate-600 md:flex-row md:items-center">
          <p>© 2026 星海涌智科技有限公司</p>
          <p className="tracking-[0.3em]">REACH FOR THE STARS</p>
        </div>
      </div>
    </footer>
  )
}
