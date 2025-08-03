import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Home from './pages/Home';
import FileConverter from './components/FileConverter';
import About from './pages/About';
import Policy from './pages/Privacy'; 
import Features from './pages/Features';

const App = () => {
  return (
    <section className='bg-background'>
    <Router >
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/convert/:format" element={<FileConverter />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/privacy" element={<Policy />} />
      </Routes>
    </Router>
    </section>
  );
};

export default App;
