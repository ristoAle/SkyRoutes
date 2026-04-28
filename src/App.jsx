import Home from './pages/Home'
import Commercial from './pages/Commercial'
import Business from './pages/Business'
import About from './pages/About'
import Layout from './pages/Layout'

import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />} >
          <Route path="/" element={<Home />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/commercial/:category" element={<Commercial />} />
          <Route path="/business" element={<Business />} >
          </Route>
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
