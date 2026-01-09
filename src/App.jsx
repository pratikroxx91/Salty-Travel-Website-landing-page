import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Experience from './components/Experience'
import Destination from './components/Destination'
import Testimonial from './components/Testimonial'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div className='container mx-auto px-4'>
        <Navbar />
        <Hero />
        <Categories />
        <Experience />
        <Destination />
        <Testimonial />
        <Newsletter />
        <Footer />
      </div>
    </>
  )
}

export default App
