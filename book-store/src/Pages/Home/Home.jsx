import { useState } from 'react'
import styles from './Home.module.css'

import HeroSection from '../../components/HeroSection/HeroSection.jsx';
import Features from '../../components/Features/Features.jsx';
import Recommended from '../../components/Recommended/Recommended.jsx';
function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <HeroSection />
      <Features />
      <Recommended />
     
    </>
  )
}

export default Home
