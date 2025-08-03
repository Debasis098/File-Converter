// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import FileConverter from '../components/FileConverter';
import Card from '../components/Card';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* File Converter section - no wrapper needed now */}
      <FileConverter /> 

      {/* Card Section */}
      <Card />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
