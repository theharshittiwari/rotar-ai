import "./App.css";
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Templates from "./components/Templates"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"
import Companies from "./components/Companies"
import Conversation from "./components/Conversation"
import CTA from "./components/CTA"

function App() {
  return (
    <>
  <Navbar />
  <Hero />
  <Companies />
  <Features />
  <Conversation />
  <Templates />
  <Testimonials />
  <CTA />
  <Footer />
</>
  )
}

export default App