import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: '动态', href: '#news' },
  { label: '产品', href: '#products' },
  { label: '技术', href: '#tech' },
  { label: '关于', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/8 bg-[#04060b]/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-baseline gap-3">
          <span className="text-lg font-black tracking-tight text-white">星海涌智</span>
          <span className="hidden text-[10px] font-medium tracking-[0.35em] text-slate-500 sm:inline">
            XINGHAI AI
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm text-slate-400 transition-colors duration-300 hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-cyan-300 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#about"
            className="border border-white/25 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-white transition-all duration-300 hover:border-cyan-300 hover:text-cyan-200"
          >
            联系我们
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center text-slate-200 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="菜单"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-white/10 bg-[#04060b]/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/5 px-2 py-4 text-sm text-slate-200"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
