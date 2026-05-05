import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import WaveDivider from '@/components/WaveDivider'
import Services from '@/components/Services'
import Feature from '@/components/Feature'
import Pricing from '@/components/Pricing'
import About from '@/components/About'
import Reviews from '@/components/Reviews'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BackTop from '@/components/BackTop'
import CursorPaw from '@/components/CursorPaw'
import ClientEffects from '@/components/ClientEffects'

export default function Home() {
  return (
    <>
      <CursorPaw />
      <BackTop />
      <ClientEffects />
      <Nav />
      <Hero />
      <WaveDivider
        bg="var(--warm-white)"
        fill="var(--cream)"
        path="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
      />
      <Services />
      <WaveDivider
        bg="var(--brown)"
        fill="var(--warm-white)"
        path="M0,0 C480,80 960,0 1440,60 L1440,80 L0,80 Z"
      />
      <Feature />
      <WaveDivider
        bg="var(--cream)"
        fill="var(--brown)"
        path="M0,60 C360,0 1080,80 1440,20 L1440,80 L0,80 Z"
      />
      <Pricing />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </>
  )
}
