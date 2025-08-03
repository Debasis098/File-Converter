import React, { useEffect, useRef, useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import Rakesh from '../assets/Rakesh.jpg'
import Debasis from '../assets/Debasis.jpg'

const About = () => {
    const [isVisible, setIsVisible] = useState({});
    const sectionRefs = useRef({});

    useEffect(() => {
        const observers = {};

        Object.keys(sectionRefs.current).forEach(key => {
            if (sectionRefs.current[key]) {
                observers[key] = new IntersectionObserver(
                    ([entry]) => {
                        setIsVisible(prev => ({
                            ...prev,
                            [key]: entry.isIntersecting
                        }));
                    },
                    { threshold: 0.1 }
                );
                observers[key].observe(sectionRefs.current[key]);
            }
        });

        return () => {
            Object.values(observers).forEach(observer => observer.disconnect());
        };
    }, []);


    return (
        <div className="min-h-screen bg-slate-900 text-gray-300">
            {/* Hero Section */}
            <div
                ref={el => sectionRefs.current.hero = el}
                className={`relative overflow-hidden py-20 px-6 transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
                </div>

                <div className="relative max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-200 to-emerald-400 bg-clip-text text-transparent">
                        About File Converter
                    </h1>

                    <div className="w-20 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto mb-8 rounded-full" />

                    <p className="text-2xl text-gray-400 leading-relaxed max-w-5xl mx-auto">
                        File Converter is a powerful, user-friendly tool designed to seamlessly transform your files between different formats.
                        Built with modern web technologies, our platform ensures fast, secure, and reliable file conversion while maintaining
                        the highest quality standards. Whether you're converting documents, images, or media files, we've got you covered.
                    </p>
                </div>
            </div>

            {/* Team Section */}
            <div
                ref={el => sectionRefs.current.profiles = el}
                className="py-20 px-6"
            >
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.profiles ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}>
                        <h2 className="text-4xl font-bold mb-4 text-gray-200">Meet Our Team</h2>
                        <p className="text-gray-400 text-2xl">The passionate developers behind File Converter</p>
                        <div className="w-16 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
                    </div>

                    {/* Profile Cards */}
                    <div className="flex flex-col md:flex-row justify-center items-start gap-16 max-w-6xl mx-auto pt-16">

                        <ProfileCard
                            name="Rakesh Kr. Dey"
                            email="deyrakesh909@gmail.com"
                            description="Frontend developer and 3rd year BCA student focused on building fast, user-friendly, and accessible web interfaces."
                            github="https://github.com/Rakesh-Dey-013"
                            linkedin="https://www.linkedin.com/in/rakeshdey007/"
                            twitter="https://x.com/RD_Gaming796974"
                            instagram="https://www.instagram.com/rakesh._._007"
                            image={Rakesh}
                            delay={400}
                        />
                        <ProfileCard
                            name="Debasis Ruidas"
                            email="debasis0221@gmail.com"
                            description="Frontend developer and 3rd year BCA student focused on building fast, user-friendly, and accessible web interfaces."
                            github="https://github.com/Debasis098"
                            linkedin="https://www.linkedin.com/in/debasis0221/"
                            twitter="https://x.com/Debasls?t=CL-23q7wcOSCIbzqNUfeQA&s=09"
                            instagram="https://www.instagram.com/debasls_/profilecard/?igsh=dmo0OGszYWsydTZq"
                            image={Debasis}
                            delay={400}
                        />

                    </div>
                </div>
            </div>

        </div>
    );
};

export default About;