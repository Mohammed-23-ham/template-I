import { useEffect, useState } from 'react'
import './App.css'
import { Header, Home, WhatWeDo, Testimonials, Gallery, ContactUs } from './index'

function App() {

const [scroll, setScroll] = useState(false)

useEffect(() => {
  const handleScroll = () => {
    if(window.scrollY > 200) {
      setScroll(true)
    } else {
      setScroll(false)
    }
  }

  window.addEventListener('scroll', handleScroll)

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
}, [])

  return (
    <>
      <Header scroll={scroll} />
      <Home />
      <WhatWeDo />
      <Testimonials />
      <Gallery />
      <ContactUs />
    </>
  )
}

export default App
