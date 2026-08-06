import React from 'react';
import { TRAINERS_DATA } from '../data/gymData';
import { Trainer } from '../types';
import { Award, Calendar, Sparkles, Star, ChevronRight, CheckCircle2 } from 'lucide-react';

interface TrainersSectionProps {
  onBookTrainer: (trainer: Trainer) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onBookTrainer }) => {
  return (
    <section id="trainers" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> World-Class Coaching Staff
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            MASTER ATHLETIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">COACHES</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our certified master coaches specialize in progressive strength loading, biometric conditioning, and athletic recovery to unlock your maximum physical potential.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS_DATA.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-slate-800/60 rounded-2xl border border-slate-700/80 overflow-hidden hover:border-blue-500/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                  
                  {/* Experience Badge */}
                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-700 text-cyan-400 text-[11px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>{trainer.experienceYears} Yrs Exp</span>
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-bold text-blue-400 mt-0.5">{trainer.role}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {trainer.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {trainer.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-900 border border-slate-700/80 text-slate-300 text-[10px] font-semibold px-2.5 py-1 rounded-md"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="pt-2 border-t border-slate-700/60 space-y-1">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Certifications:</p>
                    <p className="text-[11px] text-slate-300 truncate">
                      {trainer.certifications.join(' • ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onBookTrainer(trainer)}
                  id={`book-trainer-${trainer.id}`}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-cyan-200" />
                  <span>Book 1-on-1 Consult</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
