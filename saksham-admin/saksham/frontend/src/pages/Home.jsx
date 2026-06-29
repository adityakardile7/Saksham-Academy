import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import HallOfFame from '../components/HallOfFame/HallOfFame'
import Courses from '../components/Courses/Courses'
import Library from '../components/Library/Library'
import Reviews from '../components/Reviews/Reviews'
import Location from '../components/Location/Location'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <HallOfFame />
        <Courses />
        <Library />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
