import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Zap,
    Shield,
    FileText,
    Image,
    Music,
    Video,
    Download,
    Cloud,
    Lock,
    Sparkles,
    ArrowRight,
    CheckCircle
} from 'lucide-react';

const Features = () => {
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

    const mainFeatures = [
        {
            icon: Zap,
            title: "Lightning Fast",
            description: "Convert your files in seconds with our optimized processing engine. No more waiting around.",
            gradient: "from-yellow-400 to-orange-500"
        },
        {
            icon: Shield,
            title: "100% Secure",
            description: "Your files are automatically deleted after conversion. We prioritize your privacy and security.",
            gradient: "from-emerald-400 to-teal-500"
        },
        {
            icon: Cloud,
            title: "Cloud Processing",
            description: "Powerful cloud infrastructure handles heavy conversions without slowing down your device.",
            gradient: "from-blue-400 to-indigo-500"
        },
        {
            icon: Download,
            title: "Instant Download",
            description: "Get your converted files immediately with high-speed download links that never expire.",
            gradient: "from-purple-400 to-pink-500"
        }
    ];

    const supportedFormats = [
        {
            icon: FileText,
            category: "Documents",
            formats: ["PDF", "DOC", "DOCX", "TXT", "RTF", "ODT"],
            color: "emerald"
        },
        {
            icon: Image,
            category: "Images",
            formats: ["JPG", "PNG", "GIF", "BMP", "SVG", "WEBP"],
            color: "blue"
        },
        {
            icon: Music,
            category: "Audio",
            formats: ["MP3", "WAV", "OGG", "M4A", "FLAC", "AAC"],
            color: "yellow"
        },
        {
            icon: Video,
            category: "Video",
            formats: ["MP4", "AVI", "MOV", "WMV", "MKV", "FLV"],
            color: "red"
        }
    ];

    const additionalFeatures = [
        "Batch conversion support",
        "Custom quality settings",
        "Drag and drop interface",
        "Mobile responsive design",
        "API integration available",
        "24/7 customer support"
    ];

    const FeatureCard = ({ feature, index }) => (
        <div
            className={`group relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 hover:bg-slate-800/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-400/10 ${isVisible.mainFeatures ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            style={{ transitionDelay: `${index * 150}ms` }}
        >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

            {/* Icon */}
            <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-slate-900" />
            </div>

            {/* Content */}
            <h3 className="text-3xl font-bold text-slate-200 mb-4 group-hover:text-white transition-colors duration-300">
                {feature.title}
            </h3>
            <p className="text-slate-400 text-xl leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                {feature.description}
            </p>

            {/* Hover Arrow */}
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight className="w-6 h-6 text-emerald-400" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400/60 rounded-full group-hover:scale-150 transition-transform duration-300" />
            <div className="absolute bottom-4 left-4 w-1 h-1 bg-emerald-400/40 rounded-full group-hover:scale-200 transition-transform duration-300" />
        </div>
    );

    const FormatCard = ({ format, index }) => (
        <div
            className={`relative overflow-hidden rounded-xl bg-gradient-to-tr from-zinc-900/30 to-emerald-400/10 backdrop-blur-sm border border-slate-700/50 p-6 hover:bg-slate-800/80 transition-all duration-300 hover:scale-105 hover:shadow-lg ${isVisible.formats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            {/* Icon */}
            <div className={`inline-flex p-3 rounded-xl bg-${format.color}-500/20`}>
                <format.icon className={`w-7 h-7 text-${format.color}-400`} />
            </div>

            {/* Category */}
            <h3 className="text-2xl font-semibold text-slate-200 mb-3">{format.category}</h3>

            {/* Formats */}
            <div className="flex flex-wrap gap-2">
                {format.formats.map((fmt, idx) => (
                    <span
                        key={fmt}
                        className={`px-3 py-1 text-xs font-medium bg-${format.color}-500/20 text-${format.color}-300 rounded-full border border-${format.color}-500/30`}
                    >
                        {fmt}
                    </span>
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-900 text-slate-300">
            {/* Hero Section */}
            <div
                ref={el => sectionRefs.current.hero = el}
                className={`relative overflow-hidden py-20 px-6 transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-blue-400/5 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
                </div>

                <div className="relative max-w-6xl mx-auto text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-lg font-medium mb-6">
                        <Sparkles className="w-4 h-4 mr-2" />
                        Powerful Features
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-200 via-emerald-400 to-slate-200 bg-clip-text text-transparent">
                        Everything You Need
                    </h1>

                    <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto mb-8 rounded-full" />

                    <p className="text-2xl text-slate-400 leading-relaxed max-w-3xl mx-auto">
                        Discover the powerful features that make File Converter the ultimate solution for all your file conversion needs.
                        Fast, secure, and incredibly easy to use.
                    </p>
                </div>
            </div>

            {/* Main Features */}
            <div
                ref={el => sectionRefs.current.mainFeatures = el}
                className="py-20 px-6"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
                        {mainFeatures.map((feature, index) => (
                            <FeatureCard key={feature.title} feature={feature} index={index} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Supported Formats */}
            <div
                ref={el => sectionRefs.current.formats = el}
                className="py-20 px-6 bg-slate-800/20"
            >
                <div className="max-w-6xl mx-auto">
                    <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.formats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}>
                        <h2 className="text-5xl font-bold mb-4 text-slate-200">Supported Formats</h2>
                        <p className="text-slate-400 text-xl">Convert between dozens of popular file formats</p>
                        <div className="w-16 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {supportedFormats.map((format, index) => (
                            <FormatCard key={format.category} format={format} index={index} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Additional Features */}
            <div
                ref={el => sectionRefs.current.additional = el}
                className="py-20 px-6"
            >
                <div className="max-w-4xl mx-auto">
                    <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.additional ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}>
                        <h2 className="text-4xl font-bold mb-4 text-slate-200">And Much More</h2>
                        <p className="text-slate-400 text-xl">Additional features that make your experience even better</p>
                        <div className="w-16 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {additionalFeatures.map((feature, index) => (
                            <div
                                key={feature}
                                className={`flex text-xl items-center p-4 rounded-xl bg-slate-800/40 backdrop-blur-sm border border-slate-700/30 hover:bg-slate-800/60 transition-all duration-300 ${isVisible.additional ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                                    }`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <CheckCircle className="w-6 h-6 text-emerald-400 mr-4 flex-shrink-0" />
                                <span className="text-slate-300 font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div
                ref={el => sectionRefs.current.cta = el}
                className={`py-16 px-6 transition-all duration-1000 ${isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative p-12 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-800/80 backdrop-blur-sm border border-slate-700/50 overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />

                        <h3 className="text-4xl font-bold mb-4 text-slate-200">Ready to Get Started?</h3>
                        <p className="text-slate-400 text-xl">Join thousands of users who trust File Converter for their daily conversion needs.</p>

                        {/* <Link to="/" className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-900 font-semibold rounded-full hover:from-emerald-400 hover:to-emerald-500 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-400/30 text-xl cursor-pointer">
                                Start Converting Now
                            </button>
                        </Link> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;