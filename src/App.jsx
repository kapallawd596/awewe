import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Members from './components/Members'
import Programs from './components/Programs'
import Statistics from './components/Statistics'
import Gallery from './components/Gallery'
import VideoHighlight from './components/VideoHighlight'
import MapLocation from './components/MapLocation'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <Hero />
      <About />
      <Members />
      <Programs />
      <Statistics />
      <Gallery />
      <VideoHighlight />    {/* Video di sini */}
      <MapLocation />        {/* Peta di bawah video */}
      <Footer />
    </div>
  )
}

export default App