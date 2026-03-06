import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import ScrollAnimation from './sections/ScrollAnimation'
import Features from './sections/Features'
import Specs from './sections/Specs'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScrollAnimation />
        <Features />
        <Specs />
        <Footer />
      </main>
    </>
  )
}
