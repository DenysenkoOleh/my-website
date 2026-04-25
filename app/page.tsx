import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'
import Services from '@/components/sections/Services/Services'
import Work from '@/components/sections/Work/Work'
import { getWorkItems } from '@/lib/sanity'

export default async function Home() {
  const workItems = await getWorkItems()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work items={workItems} />
      </main>
    </>
  )
}
