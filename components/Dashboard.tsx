import React from 'react';
import { PlayCircle, Target, Zap, Trophy } from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: 'generator' | 'coach') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 border border-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10">
           <Target size={200} className="text-emerald-500" />
        </div>
        
        <div className="relative z-10 p-8 md:p-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/20">
             <Zap size={12} />
             <span>AI-Powered Fitness</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Train Smarter, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Not Harder.
            </span>
          </h1>
          <p className="text-slate-300 text-lg max-w-lg mb-8">
            Generate personalized workouts instantly or chat with our advanced AI coach to optimize your routine, nutrition, and recovery.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('generator')}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
            >
              <PlayCircle size={20} />
              <span>Create Workout</span>
            </button>
            <button 
              onClick={() => onNavigate('coach')}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all border border-slate-700 flex items-center space-x-2"
            >
              <span>Ask Coach</span>
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-colors group">
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/10 transition-colors">
            <Target className="text-emerald-500" size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Precision Planning</h3>
          <p className="text-slate-400 text-sm">
            Workouts tailored to your exact equipment list, available time, and specific fitness goals.
          </p>
        </div>

        <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-colors group">
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-cyan-500/10 transition-colors">
            <Zap className="text-cyan-500" size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Instant Adaptation</h3>
          <p className="text-slate-400 text-sm">
            Need to change it up? Generate a new plan in seconds. Never get bored of your routine.
          </p>
        </div>

        <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 hover:border-violet-500/30 transition-colors group">
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-violet-500/10 transition-colors">
            <Trophy className="text-violet-500" size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Expert Guidance</h3>
          <p className="text-slate-400 text-sm">
            Get answers on form, diet, and science from an AI trained on elite coaching data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;