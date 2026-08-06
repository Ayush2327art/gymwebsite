import React from 'react';
import { TESTIMONIALS_DATA } from '../data/gymData';
import { Star, Trophy, Quote, Sparkles, TrendingUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" /> Real Results & Transformation Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            MEMBER <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">SUCCESS</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            See how consistency, community support, and scientifically backed training yield tangible physical transformations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800/60 rounded-2xl p-8 border border-slate-700/80 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-10 h-10 text-blue-500/20 absolute top-6 right-6" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Metric Banner & User Profile */}
              <div className="space-y-4 pt-4 border-t border-slate-700/80">
                <div className="bg-gradient-to-r from-blue-950/80 to-slate-800 p-3 rounded-xl border border-blue-500/30 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-cyan-400 uppercase">Verified Metric</p>
                    <p className="text-xs font-extrabold text-white">{item.metric}</p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-900 px-2 py-1 rounded">
                    {item.timeframe}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-[11px] text-slate-400">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
