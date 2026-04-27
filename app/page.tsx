import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'
import Services from '@/components/sections/Services/Services'
import Work from '@/components/sections/Work/Work'
import Process from '@/components/sections/Process/Process'
import ContactCTA from '@/components/sections/ContactCTA/ContactCTA'
import Footer from '@/components/footer/Footer'
import { getWorkItems } from '@/lib/sanity'

export default async function Home() {
  const workItems = await getWorkItems()

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Work items={workItems} />
        <Process />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
