import React from 'react';
import { HERO_IMAGE_URL } from '../data/gymData';
import { Zap, Ticket, ArrowRight, ShieldCheck, Flame, Users, Trophy, Sparkles, Activity } from 'lucide-react';

interface HeroProps {
  onOpenDayPass: () => void;
  onExploreClasses: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenDayPass,
  onExploreClasses,
  onOpenCalculator,
}) => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-900 text-white">
      {/* Background Image with Lighting Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE_URL}
          alt="Aura Gym Interior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transform transition-transform duration-1000"
        />
        {/* Gradients to transition seamlessly into slate light grey tones */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
        
        {/* Energizing Electric Blue Glow Spotlights */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Energizing Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1.5 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-bold tracking-wider text-cyan-300 uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Premium Fitness & Performance Studio
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white uppercase">
              ENGINEER YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_25px_rgba(37,99,235,0.4)]">
                PEAK PERFORMANCE
              </span>
            </h1>

            {/* Paragraph Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
              Step into an elite training environment featuring Hammer Strength machinery, Olympic turf tracks, high-altitude cardio, and specialized recovery saunas. Led by master athletic coaches.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenDayPass}
                id="hero-claim-pass-btn"
                className="group relative inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm px-7 py-4 rounded-xl shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Ticket className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform" />
                <span>CLAIM FREE 1-DAY PASS</span>
                <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreClasses}
                id="hero-classes-btn"
                className="inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-sm px-6 py-4 rounded-xl border border-slate-700/80 hover:border-blue-500/50 transition-all backdrop-blur-sm"
              >
                <Activity className="w-4 h-4 text-blue-400" />
                <span>Explore Classes</span>
              </button>

              <button
                onClick={onOpenCalculator}
                id="hero-calculator-btn"
                className="inline-flex items-center justify-center gap-2 text-slate-300 hover:text-cyan-400 text-xs font-semibold px-3 py-2 transition-colors underline underline-offset-4 decoration-blue-500/40 hover:decoration-cyan-400"
              >
                Calculator & Macro Tool
              </button>
            </div>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>No Contract Required</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-blue-400 shrink-0" />
                <span>50+ Weekly Classes</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Sauna & Cold Plunge</span>
              </div>
            </div>
          </div>

          {/* Right Floating Card / Live Feature Preview */}
          <div className="lg:col-span-5">
            <div className="relative bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6 shadow-blue-950/40">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">Aura Pulse Status</h2>
                    <p className="text-xs text-slate-400">Real-time facility activity</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  Optimal Capacity (34%)
                </span>
              </div>

              {/* Stat Gauges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Main Gym Floor</span>
                    <span className="text-blue-400 font-bold">Mod</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 mb-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full w-[42%]"></div>
                  </div>
                  <p className="text-[11px] text-slate-500">Free weight platforms clear</p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Next Class</span>
                    <span className="text-cyan-400 font-bold">12m</span>
                  </div>
                  <p className="text-xs font-bold text-white truncate">Oxygen HIIT Pulse</p>
                  <p className="text-[11px] text-slate-400">Coach Elena • 4 spots left</p>
                </div>
              </div>

              {/* Quick Perks Card */}
              <div className="bg-gradient-to-r from-blue-900/30 to-slate-800/40 p-4 rounded-xl border border-blue-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-300 font-bold text-sm">
                    1st
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">First Visit Free</p>
                    <p className="text-[11px] text-slate-300">Includes InBody body scan & locker pass</p>
                  </div>
                </div>
                <button
                  onClick={onOpenDayPass}
                  className="text-xs font-extrabold text-blue-400 hover:text-cyan-300 underline"
                >
                  Get Pass
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Key Metric Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-800">
          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white tracking-tight">1,200+</p>
              <p className="text-xs text-slate-400 font-medium">Active Members</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white tracking-tight">50+</p>
              <p className="text-xs text-slate-400 font-medium">Classes Weekly</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white tracking-tight">15+</p>
              <p className="text-xs text-slate-400 font-medium">Elite Master Coaches</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white tracking-tight">98.4%</p>
              <p className="text-xs text-slate-400 font-medium">Goal Success Rate</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
