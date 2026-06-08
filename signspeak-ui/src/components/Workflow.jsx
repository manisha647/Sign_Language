import React from 'react';
import { 
  Camera, 
  Cpu, 
  BrainCircuit, 
  FileText, 
  Monitor, 
  Volume2, 
  MoveRight, 
  MoveDown 
} from 'lucide-react';
import { motion } from 'framer-motion';

const WorkflowCard = ({ icon: Icon, title, description, colorClass }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-100/50 border border-slate-50 flex flex-col items-start text-left gap-4 h-full"
  >
    <div className={`p-4 rounded-2xl ${colorClass} text-white shadow-lg flex-shrink-0`}>
      <Icon size={24} strokeWidth={2.5} />
    </div>
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export default function Workflow() {
  const topSteps = [
    {
      icon: Camera,
      title: "Camera Input",
      description: "Raspberry Pi Camera / USB Cam captures hand gestures in real-time",
      colorClass: "bg-[#22D3EE]"
    },
    {
      icon: Cpu,
      title: "Image Processing",
      description: "OpenCV processes frames, detects hand regions & extracts features",
      colorClass: "bg-[#C084FC]"
    },
    {
      icon: BrainCircuit,
      title: "ML/DL Model",
      description: "CNN + LSTM neural network recognizes gestures with high accuracy",
      colorClass: "bg-[#6366F1]"
    },
    {
      icon: FileText,
      title: "Text Output",
      description: "Recognized gestures converted to meaningful text sentences",
      colorClass: "bg-[#22C55E]"
    }
  ];

  return (
    <section id="workflow" className="max-w-7xl mx-auto px-8 py-20 text-center">
      {/* Heading */}
      <div className="mb-12 space-y-4">
        <h2 className="text-5xl font-black text-slate-900">
          How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#22D3EE]">Works</span>
        </h2>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm">
          A seamless pipeline from gesture capture to voice output, powered by edge computing
        </p>
      </div>

      {/* Top Row: 4 Cards in 1 Line */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
        {topSteps.map((step, idx) => (
          <div key={idx} className="relative h-full">
            <WorkflowCard {...step} />
            {/* Connector Arrow for Desktop */}
            {idx < 3 && (
              <div className="hidden xl:flex items-center absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-200">
                <MoveRight size={18} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tighter Middle Transition */}
      <div className="flex flex-col items-center my-6"> {/* Reduced margin here */}
        <div className="h-8 w-px bg-gradient-to-b from-slate-100 to-[#6366F1]/30" />
        <div className="p-1.5 rounded-full border border-slate-100 bg-white shadow-sm text-[#6366F1]">
          <MoveDown size={18} />
        </div>
        <div className="h-8 w-px bg-gradient-to-t from-slate-100 to-[#6366F1]/30" />
      </div>

      {/* Bottom Row: 2 Cards Centered */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto items-stretch">
        <WorkflowCard 
          icon={Monitor}
          title="LED/LCD Display"
          description="Visual feedback for deaf users"
          colorClass="bg-[#22D3EE]"
        />
        <WorkflowCard 
          icon={Volume2}
          title="Text-to-Speech"
          description="Audio output for hearing users"
          colorClass="bg-[#A5F3FC] !text-[#0891B2]"
        />
      </div>
    </section>
  );
}