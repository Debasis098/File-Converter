import React from 'react';

const Policy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl bg-gradient-to-br from-card-background to-emerald-400/10 backdrop-blur-md border border-border rounded-2xl shadow-2xl p-8 md:p-12 text-gray-200">
        <h1 className="text-4xl font-extrabold text-font mb-4"><span className='text-primary'>Privacy</span> Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: July 25, 2025</p>

        <div className="space-y-8 text-base leading-relaxed">
          <section>
            <h2 className="text-3xl font-semibold text-white mb-2">1. Introduction</h2>
            <p className='text-xl'>
              We respect your privacy and are committed to protecting your data. This policy outlines what information we collect and how it is used.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-white mb-2">2. Information We Collect</h2>
            <p className='text-xl'>
              We may collect personal details like your name and email address when you interact with our services or contact us directly.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-white mb-2">3. How We Use Your Information</h2>
            <p className='text-xl'>
              Collected data is used to enhance user experience, respond to your queries, and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-white mb-2">4. Sharing Your Information</h2>
            <p className='text-xl'>
              We do not sell or share your personal data with third parties, except when legally required or to ensure service protection.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-white mb-2">5. Contact Us</h2>
            <p className='text-xl'>
              For questions about this policy, feel free to reach out via{' '}
              <a
                href="mailto:support@example.com"
                className="text-blue-400 underline hover:text-blue-300 transition duration-200"
              >
                fileConverter@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Policy;
