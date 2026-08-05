import StarRiverCanvas from '../components/StarRiverCanvas'
import Navbar from '../sections/Navbar'
import Hero from '../sections/Hero'
import Marquee from '../sections/Marquee'
import News from '../sections/News'
import Products from '../sections/Products'
import Tech from '../sections/Tech'
import Stats from '../sections/Stats'
import About from '../sections/About'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#04060b] text-slate-100 antialiased">
      {/* 全屏星河特效背景 */}
      <StarRiverCanvas className="pointer-events-none fixed inset-0 z-0 h-full w-full" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <News />
          <Products />
          <Stats />
          <Tech />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  )
}
