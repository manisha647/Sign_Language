import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Text Content */}
        <div className="space-y-8">
          {/* Project Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            IoT + Edge AI Project
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.1]">
            Real-Time <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9]">Sign</span> <br />
            <span className="text-[#818CF8]">Language</span> <br />
            to Text & Voice
          </h1>

          {/* Subtext */}
          <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium">
            A bidirectional communication device for hearing & speech impaired individuals. 
            Powered by Raspberry Pi, Computer Vision, and Deep Learning.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => navigate('/demo')}
              className="px-8 py-4 bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] text-white rounded-2xl font-black shadow-lg shadow-cyan-200/50 hover:scale-105 transition-transform flex items-center gap-2"
            >
              🎯 View Demo →
            </button>
            
            <button className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black hover:bg-slate-50 transition-colors flex items-center gap-2">
              ▶️ About Project
            </button>
          </div>
        </div>

        {/* Right Side: Visual Mockup */}
<div className="relative">
  {/* Decorative Background Glows */}
  <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-100/50 rounded-full blur-3xl" />
  <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl" />

  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative bg-white p-6 rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100"
  >
    {/* Dark Camera Interface Mockup */}
    <div className="bg-[#0F172A] rounded-[2.5rem] p-8 aspect-video flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Top Status Bar */}
      <div className="absolute top-6 left-8 right-8 flex justify-between items-center">
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Live</span>
        </div>
        <span className="text-slate-500 text-[10px] font-bold">30 FPS</span>
      </div>

      {/* BREATHING SIGN ICON */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-24 h-24 bg-gradient-to-br from-[#22D3EE] to-[#0EA5E9] rounded-full flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(34,211,238,0.3)]"
      >
        🤘
      </motion.div>

      {/* Prediction Overlay */}
      <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
        <div className="flex justify-between items-center mb-1">
          <span className="text-emerald-400 text-[10px] font-black tracking-widest uppercase">Detected:</span>
          <span className="text-emerald-400 text-[10px] font-black">92% CONFIDENCE</span>
        </div>
        <p className="text-white text-lg font-bold">"Hello, I need help"</p>
      </div>

    </div>
  </motion.div>
</div>

      </div>
    </section>
  );
}