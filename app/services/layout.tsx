import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  )
}
