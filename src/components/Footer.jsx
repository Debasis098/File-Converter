import React from 'react';

const Footer = () => {
  return (
    <section className="bg-background text-font border-t border-border">
      <footer className="w-full mt-10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">About</h3>
            <p className="text-base leading-relaxed text-zinc-400">
              File Converter is a fast, reliable, and secure tool to convert your files between PDF, Word, Excel, PowerPoint, and image formats. No signup required.
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Features</h3>
            <ul className="text-base space-y-2 text-zinc-400">
              <li>• Easy Drag & Drop</li>
              <li>• Supports 10+ File Formats</li>
              <li>• Instant Download</li>
              <li>• Completely Free & No Signup</li>
            </ul>
          </div>

          {/* Supported Formats */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Supported Formats</h3>
            <p className="text-base leading-relaxed text-zinc-400">
              Convert between PDF, DOCX, PPT, JPG, PNG, TXT, and more. We support over 10 file formats with high accuracy and fast processing.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="bg-card-background border-t border-border text-center py-4 text-sm text-zinc-500">
          © 2025 File Converter App. All rights reserved.
        </div>
      </footer>
    </section>
  );
};

export default Footer;
