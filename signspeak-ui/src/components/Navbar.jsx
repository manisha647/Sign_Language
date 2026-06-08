import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-indigo-200">
            🖐️
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">
            SignSpeak<span className="text-indigo-600">AI</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Live Demo Button */}
        <button
          onClick={() => navigate('/demo')}
          className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] text-white px-6 py-2.5 rounded-full text-xs font-black shadow-lg shadow-indigo-100 flex items-center gap-2 hover:scale-105 transition-transform"
        >
          🎯 Live Demo
        </button>
      </div>
    </nav>
  );
}