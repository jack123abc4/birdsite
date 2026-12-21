import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';


import Home from './Routes/Home.jsx'
import About from './Routes/About.jsx'


import './App.css';


function App() {
  return (
    <BrowserRouter>
        <div className="App">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    </BrowserRouter>
  )
}

export default App
