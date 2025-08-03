import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background text-font">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-7xl text-font font-bold mb-6">
            Convert Your Files <span className="text-primary">Easily</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8 text-font">
            Fast, secure, and free online file conversion for all your documents. No signup required.
          </p>
          {/* Smooth scroll link */}
          <a
            href="#converter"
            className="inline-block px-8 py-3 bg-extra-primary hover:bg-primary rounded-lg font-medium text-black transition-colors shadow-lg hover:shadow-blue-500/20 text-2xl"
          >
            Start Converting
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
