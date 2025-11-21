import React, { useState } from 'react';
import { Loader2, Timer, BarChart, Dumbbell, Info, CheckCircle } from 'lucide-react';
import { FitnessLevel, Goal, Equipment, WorkoutFormData, WorkoutPlan } from '../types';
import { generateWorkoutPlan } from '../services/geminiService';

const WorkoutGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<WorkoutFormData>({
    level: FitnessLevel.Intermediate,
    goal: Goal.MuscleGain,
    equipment: Equipment.FullGym,
    duration: 45
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const result = await generateWorkoutPlan(formData);
      setPlan(result);
    } catch (err) {
      setError("Failed to generate workout. Please verify your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold text-white">Workout Generator</h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Define your parameters and let our AI architect the perfect session for your specific goals and equipment.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Goal Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Main Goal</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  value={formData.goal}
                  onChange={(e) => setFormData({...formData, goal: e.target.value as Goal})}
                >
                  {Object.values(Goal).map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              {/* Level Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Experience Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(FitnessLevel).map((level) => (
                    <button
                      type="button"
                      key={level}
                      onClick={() => setFormData({...formData, level})}
                      className={`p-2 text-xs font-medium rounded-lg border transition-all ${
                        formData.level === level
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                          : 'bg-slate-950 border-slate-700 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Equipment Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Equipment</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  value={formData.equipment}
                  onChange={(e) => setFormData({...formData, equipment: e.target.value as Equipment})}
                >
                  {Object.values(Equipment).map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>

              {/* Duration Slider */}
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <label className="font-medium text-slate-300">Duration</label>
                  <span className="text-emerald-400">{formData.duration} min</span>
                </div>
                <input 
                  type="range" 
                  min="15" 
                  max="120" 
                  step="5" 
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Dumbbell className="w-5 h-5" />
                    <span>Generate Plan</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-2">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          {!plan && !loading && !error && (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4 bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-2xl min-h-[400px]">
              <Dumbbell className="w-16 h-16 opacity-20" />
              <p>Your personalized workout plan will appear here</p>
            </div>
          )}

          {loading && !plan && (
             <div className="h-full flex flex-col items-center justify-center space-y-6 bg-slate-900/30 border border-slate-800 rounded-2xl min-h-[400px]">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Dumbbell className="w-6 h-6 text-emerald-500 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold text-white">Crafting Your Session</h3>
                  <p className="text-slate-400">Analyzing muscle groups and intensity...</p>
                </div>
             </div>
          )}

          {plan && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Plan Header */}
              <div className="bg-gradient-to-r from-emerald-900/40 to-cyan-900/40 border border-emerald-500/30 p-6 rounded-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
                    <span className="px-3 py-1 bg-emerald-500 text-slate-950 text-xs font-bold rounded-full uppercase tracking-wider">
                      {plan.difficulty}
                    </span>
                  </div>
                  <p className="text-slate-300 mb-6">{plan.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-slate-400">
                    <div className="flex items-center space-x-2">
                      <Timer className="w-4 h-4 text-emerald-400" />
                      <span>{plan.durationMinutes} mins</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BarChart className="w-4 h-4 text-cyan-400" />
                      <span>{plan.exercises.length} Exercises</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exercises List */}
              <div className="space-y-4">
                {plan.exercises.map((exercise, idx) => (
                  <div key={idx} className="bg-slate-900 p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                           <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-sm font-bold text-emerald-500">
                             {idx + 1}
                           </div>
                           <h4 className="text-lg font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
                             {exercise.name}
                           </h4>
                        </div>
                        <div className="ml-11">
                           <span className="inline-block px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-400">
                             {exercise.muscleGroup}
                           </span>
                           {exercise.notes && (
                             <p className="text-sm text-slate-500 mt-2 flex items-start space-x-1">
                               <Info className="w-4 h-4 shrink-0 mt-0.5" />
                               <span>{exercise.notes}</span>
                             </p>
                           )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 md:space-x-6 ml-11 md:ml-0">
                         <div className="text-center px-3 py-2 bg-slate-950 rounded-lg min-w-[70px]">
                            <div className="text-lg font-bold text-white">{exercise.sets}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Sets</div>
                         </div>
                         <div className="text-center px-3 py-2 bg-slate-950 rounded-lg min-w-[70px]">
                            <div className="text-lg font-bold text-white">{exercise.reps}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Reps</div>
                         </div>
                         <div className="text-center px-3 py-2 bg-slate-950 rounded-lg min-w-[70px]">
                            <div className="text-lg font-bold text-white">{exercise.rest}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Rest</div>
                         </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkoutGenerator;