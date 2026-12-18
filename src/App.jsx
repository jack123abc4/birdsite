import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import TestComp from "./TestComp.jsx"
import UncontrolledExample from './UncontrolledExample.jsx'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className="App">
            <header className="App-header">
                <img src={reactLogo} className="logo react" alt="React logo" />
                <h1>This is the birdsite</h1>
            </header>
            
        </div>
        <div>
            <TestComp />
        </div>
       
    </>
  )
}

export default App
