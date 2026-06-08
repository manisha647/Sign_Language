import React from 'react';
import { motion } from 'framer-motion';

const TechItem = ({ icon, name, description }) => (
  <div className="flex items-center gap-4 bg-white/50 p-4 rounded-2xl border border-slate-50 hover:shadow-md transition-shadow">
    <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-xl flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="text-sm font-bold text-slate-900">{name}</h4>
      <p className="text-[11px] text-slate-500 font-medium">{description}</p>
    </div>
  </div>
);

const ColumnHeader = ({ icon, title, colorClass }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className={`w-10 h-10 rounded-xl ${colorClass} flex items-center justify-center text-white shadow-lg`}>
      {icon}
    </div>
    <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
  </div>
);

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 max-w-7xl mx-auto px-8">
      {/* Section Heading */}
      <div className="text-center mb-16 space-y-4">
        <div className="inline-block px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 text-xs font-bold uppercase tracking-widest">
          Technology
        </div>
        <h2 className="text-5xl font-black text-slate-900">
          Built With <span className="text-[#818CF8]">Cutting-Edge</span> <span className="text-[#22D3EE]">Tech</span>
        </h2>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm">
          A powerful combination of hardware and software for real-time gesture recognition
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Hardware Column */}
        <div>
          <ColumnHeader icon="⚡" title="Hardware" colorClass="bg-blue-500" />
          <div className="space-y-3">
            <TechItem icon="🥧" name="Raspberry Pi 4" description="Main processing unit" />
            <TechItem icon="📷" name="Pi Camera v2" description="Image capture" />
            <TechItem icon="🎤" name="USB Microphone" description="Voice input" />
            <TechItem icon="📺" name="LCD Display" description="16×2 character display" />
            <TechItem icon="🔊" name="Speaker Module" description="Audio output" />
            <TechItem icon="💡" name="LED Indicators" description="Status feedback" />
          </div>
        </div>

        {/* Software Column */}
        <div>
          <ColumnHeader icon="💻" title="Software" colorClass="bg-purple-500" />
          <div className="space-y-3">
            <TechItem icon="🐍" name="Python" description="Core programming" />
            <TechItem icon="👁️" name="OpenCV" description="Image processing" />
            <TechItem icon="🧠" name="TensorFlow Lite" description="ML inference" />
            <TechItem icon="🖐️" name="MediaPipe" description="Hand detection" />
            <TechItem icon="🗣️" name="pyttsx3" description="Text-to-speech" />
            <TechItem icon="🌐" name="Flask API" description="IoT connectivity" />
          </div>
        </div>

        {/* ML/AI Column */}
        <div>
          <ColumnHeader icon="🤖" title="ML/AI" colorClass="bg-emerald-500" />
          <div className="space-y-3 mb-10">
            <TechItem icon="🔳" name="CNN" description="Feature extraction" />
            <TechItem icon="🔄" name="LSTM" description="Sequence learning" />
            <TechItem icon="📊" name="Dataset" description="ASL/ISL gestures" />
            <TechItem icon="🔀" name="Transfer Learning" description="Pre-trained models" />
          </div>

          {/* Model Architecture Diagram snippet */}
          <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Model Architecture</p>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-bold rounded-lg border border-purple-100">Input</span>
              <span className="text-slate-300">→</span>
              <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-bold rounded-lg shadow-sm">CNN</span>
              <span className="text-slate-300">→</span>
              <span className="px-3 py-1 bg-purple-500 text-white text-[10px] font-bold rounded-lg shadow-sm">LSTM</span>
              <span className="text-slate-300">→</span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg border border-emerald-100">Output</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}