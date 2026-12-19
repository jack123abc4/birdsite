import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import TestComp from "./TestComp.jsx"
import MainCarousel from './MainCarousel.jsx'
import Nav from './Nav.jsx'

import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className="App">
            <Nav />
           <MainCarousel />
            
        </div>
      
  
       

       
    </>
  )
}

export default App
