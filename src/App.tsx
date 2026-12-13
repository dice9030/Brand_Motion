import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import type { Flavor } from './data/flavors'
import { flavors } from './data/flavors'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ForTheTable } from './components/ForTheTable'
import { FeaturedDishes } from './components/FeaturedDishes'
import { About } from './components/About'
import { MenuSection } from './components/MenuSection'
import { Gallery } from './components/Gallery'
import { Testimonials } from './components/Testimonials'
import { Reservations } from './components/Reservations'
import { Footer } from './components/Footer'

export default function App() {
  const [ink, setInk] = useState<Flavor['ink']>(flavors[0].ink)
  const onInkChange = useCallback((i: Flavor['ink']) => setInk(i), [])

  return (
    // reducedMotion="user": con prefers-reduced-motion se omiten las animaciones de transform
    <MotionConfig reducedMotion="user">
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-full bg-white px-4 py-2 font-bold text-tinta focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Navbar ink={ink} />
      <main id="contenido">
        <Hero onInkChange={onInkChange} />
        <ForTheTable />
        <FeaturedDishes />
        <About />
        <MenuSection />
        <Gallery />
        <Testimonials />
        <Reservations />
      </main>
      <Footer />
    </MotionConfig>
  )
}
