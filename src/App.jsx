import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
// import { Home, About, ContactUs, Gallery }  from './Routes'
import Home from './routes/Home';
import About from './routes/About';
import Services from './routes/Services2';
import Gallery from './routes/Gallery';
import ContactUs from './routes/ContactUs';




import './App.css';


function App() {
  return (
    <BrowserRouter>
        <div className="App">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contactus" element={<ContactUs />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    </BrowserRouter>
  )
}

export default App
