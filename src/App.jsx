
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"

import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import About from "./Components/About"
import WhyGEU from "./Components/Why"
import Admission from "./Components/Admission"
import FAQs from "./Components/Faqs"
import Programmes from "./Components/Programmes"
import Footer from "./Components/Footer"
import PrivacyPolicy from "./PrivacyPolicy"
import FinalCTA from "./CTAfinal"
import Placements from "./Components/Placements"
import BackToTop from "./Components/BackToTop"

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    })
  }, [pathname])

  return null
}

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <WhyGEU />
      <Programmes />
      <Admission />
      <Placements />
      <FAQs />
      <FinalCTA />
      <Footer />
      <BackToTop/>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
