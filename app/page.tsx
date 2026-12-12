import dynamic from 'next/dynamic'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/ui/Marquee'

const Work = dynamic(() => import('@/components/sections/Work'), {
  ssr: false,
  loading: () => <div className="h-[600px] w-full bg-bg" />,
})

const TechStack = dynamic(() => import('@/components/sections/TechStack'), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-bg" />,
})

const Services = dynamic(() => import('@/components/sections/Services'), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-bg" />,
})

const About = dynamic(() => import('@/components/sections/About'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-bg-2" />,
})

const BlogMarquee = dynamic(() => import('@/components/sections/BlogMarquee'), {
  ssr: false,
  loading: () => <div className="h-[300px] w-full bg-bg" />,
})

const Contact = dynamic(() => import('@/components/sections/Contact'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-bg" />,
})

export default function Home() {
  return (
    <main id="main" className="min-h-[200vh] selection:bg-accent selection:text-ink-2 outline-none">
      <Hero />
      <Marquee />
      <Work />
      <TechStack />
      <Services />
      <About />
      <BlogMarquee />
      <Contact />
    </main>
  )
}
