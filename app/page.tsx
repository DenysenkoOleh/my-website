import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'
import Services from '@/components/sections/Services/Services'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
      </main>
    </>
  )
}
