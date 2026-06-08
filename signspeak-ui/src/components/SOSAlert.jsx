import React from 'react';
import { motion } from 'framer-motion';

const SOSFeature = ({ icon, text }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-lg border border-red-100 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <p className="text-slate-600 font-medium text-sm md:text-base">{text}</p>
  </div>
);

export default function SOSAlert() {
  return (
    <section id="sos-alert" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-500 text-xs font-bold uppercase tracking-widest">
            <span>⚠️</span> Emergency Feature
          </div>
          
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              IoT-Enabled <br />
              <span className="text-red-500">SOS Alert System</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
              In critical situations, a special gesture (✋ HELP) instantly triggers 
              an emergency alert to pre-configured contacts with the user's real-time location.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <SOSFeature icon="🔔" text='Special "HELP" gesture recognition' />
            <SOSFeature icon="📍" text="Automatic GPS location sharing" />
            <SOSFeature icon="📞" text="SMS/Push notification to emergency contacts" />
          </div>
        </div>

        {/* Right Side: Visual Mockup */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute inset-0 bg-red-500/5 blur-[120px] rounded-full" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-slate-50 p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-2xl"
          >
            <div className="bg-[#1E293B] rounded-[2.5rem] aspect-[4/5] md:aspect-square flex flex-col items-center justify-center relative overflow-hidden shadow-inner border-4 border-slate-800">
              
              {/* Phone Status Bar Mockup */}
              <div className="absolute top-6 left-8 right-8 flex justify-between items-center">
                <span className="text-white text-xs font-bold">9:41</span>
                <div className="flex gap-1.5">
                  <span className="w-4 h-2 bg-white/20 rounded-sm" />
                  <span className="w-4 h-2 bg-emerald-400 rounded-sm" />
                </div>
              </div>

              {/* SOS Icon */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-32 h-32 rounded-full bg-red-500 flex items-center justify-center text-6xl shadow-[0_0_50px_rgba(239,68,68,0.4)] mb-8"
              >
                🖐️
              </motion.div>

              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">
                Tap to simulate emergency gesture
              </p>

              <button className="px-8 py-3 bg-red-500 text-white rounded-xl font-black text-sm hover:bg-red-600 transition-colors shadow-lg active:scale-95">
                Trigger SOS
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}             