import React, { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const formatMappings = [
    { label: 'PDF to Word', value: 'pdf-docx' },
    { label: 'Word to PDF', value: 'docx-pdf' },
    { label: 'JPG to PNG', value: 'jpg-png' },
    { label: 'PNG to JPG', value: 'png-jpg' },
    { label: 'Word to PowerPoint', value: 'docx-ppt' },
    { label: 'PowerPoint to Word', value: 'ppt-docx' },
    { label: 'PowerPoint to PDF', value: 'ppt-pdf' },
    { label: 'PDF to PowerPoint', value: 'pdf-ppt' },
    { label: 'TXT to PDF', value: 'txt-pdf' },
];

const Card = () => {
    const navigate = useNavigate();

    const handleClick = (formatValue) => {
        navigate(`/convert/${formatValue}`);
    };

    return (
        <>
            <h1 className='text-center text-5xl text-gray-400 font-bold'>Format Cards</h1>
            <div className='h-1 w-20 bg-emerald-500 rounded flex justify-center text-center mx-auto my-3'></div>

            <div className="min-h-screen p-15 flex justify-center items-center overflow-hidden relative bg-transparent">
                {/* Ambient background effects */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/3 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-teal-500/4 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-2/3 left-2/3 w-64 h-64 bg-emerald-400/2 rounded-full blur-2xl animate-pulse delay-500"></div>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl relative z-10">
                    {formatMappings.map((format, index) => (
                        <div
                            key={index}
                            onClick={() => handleClick(format.value)}
                            className={`
              group relative cursor-pointer
              transform transition-all duration-700 ease-out
              hover:scale-105 hover:-translate-y-3
              
            `}
                        >
                            {/* File/Folder Shape Container */}
                            <div className="relative w-full h-64 rounded-xl">
                                {/* Main file body */}
                                <div
                                    className="absolute inset-0 bg-gradient-to-br from-gray-800/40 via-slate-800/50 to-gray-900/60 
                backdrop-blur-2xl border border-gray-700/30 group-hover:border-emerald-500/40 
                shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-500 rounded-xl"
                                    style={{
                                        clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
                                        backdropFilter: 'blur(25px)',
                                    }}
                                >
                                    {/* Folded corner effect */}
                                    <div
                                        className="absolute top-0 right-0 w-6 h-6 bg-gradient-to-br from-emerald-400/20 to-teal-500/30 
                  group-hover:from-emerald-400/40 group-hover:to-teal-500/50 transition-all duration-500 rounded-xl"
                                        style={{
                                            clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                                        }}
                                    />

                                    {/* Emerald spotlight from top-right */}
                                    <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-radial from-emerald-400/30 via-emerald-500/15 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"></div>
                                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-radial from-emerald-300/40 via-emerald-400/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                                    {/* Holographic shimmer effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-300/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200 skew-x-12"></div>

                                    {/* Inner content glow */}
                                    <div className="absolute inset-2 bg-gradient-to-br from-white/5 via-emerald-500/5 to-transparent rounded opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    {/* Content Area */}
                                    <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
                                        {/* Icon with floating animation */}
                                        <div className="relative mb-6 group-hover:animate-pulse">
                                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-teal-600/40 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 scale-125"></div>
                                            <div className="relative bg-gradient-to-br from-emerald-500/80 to-teal-600/90 p-4 rounded-2xl shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-500 group-hover:scale-110 backdrop-blur-sm border border-emerald-400/20">
                                                <FileText
                                                    size={40}
                                                    className="text-white drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300"
                                                />
                                            </div>

                                            {/* Floating particles around icon */}
                                            <div className="absolute -top-2 -right-2 w-3 h-3 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-70 group-hover:animate-bounce transition-all duration-500 delay-100"></div>
                                            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-teal-400 rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-pulse transition-all duration-500 delay-200"></div>
                                        </div>

                                        {/* Text with modern styling */}
                                        <div className="text-center">
                                            <h2 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-all duration-300 mb-2 tracking-wide">
                                                {format.label}
                                            </h2>

                                            {/* Animated progress bar */}
                                            <div className="w-full h-0.5 bg-gray-700/50 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full w-0 group-hover:w-full transition-all duration-1000 delay-200"></div>
                                            </div>

                                            {/* Subtle accent line */}
                                            <div className="mt-3 w-8 h-0.5 bg-emerald-500/0 group-hover:bg-emerald-500/80 mx-auto transition-all duration-500 rounded-full"></div>
                                        </div>
                                    </div>

                                    {/* Corner decorations */}
                                    <div className="absolute bottom-4 left-4 w-1 h-1 bg-emerald-400/40 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                                    <div className="absolute top-8 right-8 w-1.5 h-1.5 bg-teal-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500 delay-300"></div>
                                </div>

                                {/* File tab/label */}
                                <div
                                    className="absolute -top-3 left-6 bg-gradient-to-r from-emerald-500/70 to-teal-600/80 px-4 py-1 
                backdrop-blur-sm border border-emerald-400/30 shadow-lg group-hover:shadow-emerald-500/40 
                transition-all duration-500 group-hover:scale-105 rounded-lg"
                                    style={{
                                        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                                    }}
                                >
                                    <span className="text-xm font-semibold text-white/90 uppercase tracking-wider">Convert</span>
                                </div>

                                {/* Enhanced border glow */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    style={{
                                        clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
                                        background: 'linear-gradient(45deg, transparent, rgba(16, 185, 129, 0.1), transparent, rgba(20, 184, 166, 0.1), transparent)',
                                        backgroundSize: '200% 200%',
                                        animation: 'gradient-shift 3s ease infinite',
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
            </div>
        </>
    );
};

export default Card;