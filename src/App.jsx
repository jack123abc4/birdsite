import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import MainCarousel from './Components/MainCarousel.jsx'
import Nav from './Components/Nav.jsx'
import NavCopy from './Components/NavCopy.jsx'


import './App.css';


function App() {
  return (
    <>
        <div className="App">
            <NavCopy />
           <MainCarousel/>
            <div>

            </div>
            
        </div>
      
  
       

       
    </>
  )
}

export default App
