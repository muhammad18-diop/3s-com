
import Navbar from './Components/Navbar'
import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Services from './Pages/Services'
import Realisations from './Pages/Realisations'
import Contact from './Pages/Contact'
import Boutiques from './Pages/Boutiques'

function App() {
  

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/realisations" element={<Realisations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/boutiques" element={<Boutiques />} />
      </Routes>
    </>
  )
}

export default App



