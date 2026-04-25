import Nav from '@/components/nav/Nav'

export default function Home() {
  return (
    <>
      <Nav />
      <main style={{ height: '200vh', paddingTop: '80px', color: 'white' }}>
        Scroll down to test nav blur
      </main>
    </>
  )
}
