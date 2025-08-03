import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaArrowRightArrowLeft } from "react-icons/fa6";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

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
            <div className="ml-10 flex items-center space-x-1 text-2xl">
              <Link
                to="/"
                className="px-4 py-2 rounded-lg font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-lg text-2xl font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent"
              >
                About
              </Link>
              <Link
                to="/features"
                className="px-4 py-2 rounded-lg text-2xl font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent"
              >
                Features
              </Link>
              <Link
                to="/privacy" 
                className="px-4 py-2 rounded-lg text-2xl font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent"
              >
                Privacy
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg hover:bg-zinc-800/50 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent focus:outline-none transition-all duration-300"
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
      {isOpen && (
        <div className="md:hidden bg-zinc-900/95 backdrop-blur-lg shadow-xl animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg text-base font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent mx-1"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-4 py-3 rounded-lg text-base font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent mx-1"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/features"
              className="block px-4 py-3 rounded-lg text-base font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent mx-1"
              onClick={() => setIsOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/privacy" 
              className="block px-4 py-3 rounded-lg text-base font-medium text-font hover:text-white hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] hover:shadow-blue-500/10 hover:border-zinc-600 border border-transparent mx-1"
              onClick={() => setIsOpen(false)}
            >
              Privacy
            </Link>
          </div>
        </div>
      )}
      <div className="h-[0.7px] bg-border" />
    </nav>
  );
};

export default Navbar;
