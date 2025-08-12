import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaArrowRightArrowLeft } from "react-icons/fa6";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Function to check if current path matches the link
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Common styles for navigation links
  const getLinkStyles = (path, isMobile = false) => {
    const baseStyles = isMobile 
      ? "block px-3 py-3 rounded-lg text-base font-medium transition-all duration-300 mx-1 border"
      : "px-4 py-1 rounded-lg font-medium text-xl transition-all duration-300 border";
    
    const activeStyles = isActive(path)
      ? "text-white bg-zinc-800/70 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.2)] shadow-blue-500/20 border-zinc-600"
      : "text-font hover:text-white hover:bg-zinc-800/50 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border-transparent";
    
    return `${baseStyles} ${activeStyles}`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-background">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-extra-primary rounded-full filter blur-3xl opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-extra-primary to-primary rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold"><FaArrowRightArrowLeft /></span>
              </div>
              <span className="text-font font-bold text-3xl">
                File <span className="text-primary">Converter</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              <Link to="/" className={getLinkStyles('/')}>
                Home
              </Link>
              <Link to="/about" className={getLinkStyles('/about')}>
                About
              </Link>
              <Link to="/features" className={getLinkStyles('/features')}>
                Features
              </Link>
              <Link to="/privacy" className={getLinkStyles('/privacy')}>
                Privacy
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg hover:bg-zinc-800/50 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent focus:outline-none transition-all duration-300 relative z-50"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FiX size={24} className="text-font hover:text-white transition-colors" />
              ) : (
                <FiMenu size={24} className="text-font hover:text-white transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-zinc-900/95 backdrop-blur-lg shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className={getLinkStyles('/', true)}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={getLinkStyles('/about', true)}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/features"
              className={getLinkStyles('/features', true)}
              onClick={() => setIsOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/privacy"
              className={getLinkStyles('/privacy', true)}
              onClick={() => setIsOpen(false)}
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
      
      <div className="h-[0.7px] bg-border" />
    </nav>
  );
};

export default Navbar;