import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon, title, description, tag, colorClass }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-100/50 border border-slate-50 flex flex-col items-start text-left gap-4 relative overflow-hidden h-full"
  >
    {/* Upper Right Tag Badge */}
    <div className="absolute top-6 right-8 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
      {tag}
    </div>

    {/* Standard Icon Container */}
    <div className={`w-12 h-12 rounded-2xl ${colorClass} text-white shadow-lg flex items-center justify-center text-2xl flex-shrink-0`}>
      {icon}
    </div>

    <div>
      <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export default function Features() {
  // Removed "Bidirectional Communication" and "Confidence & Feedback"
  const allFeatures = [
    {
      icon: "🧠",
      tag: "AI",
      title: "Context-Aware Prediction",
      description: "Smart AI suggests next words. Sign \"I\" + \"WANT\" → suggests \"Water\", \"Food\"",
      colorClass: "bg-purple-500"
    },
    {
      icon: "✨",
      tag: "NLP",
      title: "Auto Sentence Formation",
      description: "Converts individual signs like \"HELLO WATER PLEASE\" to \"Hello, I need water please\"",
      colorClass: "bg-pink-500"
    },
    {
      icon: "🎓",
      tag: "Unique",
      title: "Gesture Learning Mode",
      description: "Users can teach custom gestures. System learns and stores them locally",
      colorClass: "bg-orange-500"
    },
    {
      icon: "🚨",
      tag: "IoT",
      title: "Emergency SOS Alert",
      description: "Special gesture (🖐️ Help) sends emergency alert with location to contacts",
      colorClass: "bg-red-500"
    },
    {
      icon: "🌐",
      tag: "IN",
      title: "Multi-Language Output",
      description: "Support for English and Hindi. \"Paani chahiye\" instead of \"Water needed\"",
      colorClass: "bg-cyan-500"
    },
    {
      icon: "⚡",
      tag: "Offline",
      title: "Edge Processing",
      description: "All processing on Raspberry Pi. No internet required for core functions",
      colorClass: "bg-yellow-500"
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50/30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-500 text-xs font-bold uppercase tracking-widest">
            Smart Features
          </div>
          <h2 className="text-5xl font-black text-slate-900 leading-tight">
            Not Just a Translator, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400">
              A Complete Assistive System
            </span>
          </h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">
            Packed with intelligent features that make communication seamless and natural
          </p>
        </div>

        {/* Grid adjusted for 3 cards per row on large screens to fit 6 cards perfectly */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allFeatures.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}