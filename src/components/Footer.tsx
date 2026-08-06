import React, { useState } from 'react';
import { Zap, MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, CheckCircle, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenDayPass: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenDayPass }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter & Banner Callout */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 p-8 rounded-3xl border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" /> Aura Athletic Insider
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              Get Weekly Workout Guides & VIP Drops
            </h3>
            <p className="text-xs text-slate-300">Join 4,500+ athletes receiving nutrition tips & schedule updates.</p>
          </div>

          <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto max-w-md">
            {subscribed ? (
              <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Subscribed! Check your inbox.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-blue-500 shrink-0 w-full md:w-64"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs shrink-0 shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Main Footer Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/40">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white uppercase">AURA GYM</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Engineered performance gym equipped with Hammer Strength platforms, Olympic turf track, cold plunge recovery lounge, and expert athletic coaching staff.
            </p>

            <div className="flex items-center gap-3 pt-2 text-slate-300">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 hover:border-blue-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 hover:border-blue-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 hover:border-blue-500 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="text-white font-extrabold text-xs uppercase tracking-wider">Navigation</p>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigateSection('overview')} className="hover:text-cyan-400 transition-colors">
                  Overview & Stats
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('classes')} className="hover:text-cyan-400 transition-colors">
                  Class Schedule
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('memberships')} className="hover:text-cyan-400 transition-colors">
                  Membership Tiers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('calculator')} className="hover:text-cyan-400 transition-colors">
                  Macro & BMI Tool
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('trainers')} className="hover:text-cyan-400 transition-colors">
                  Coaching Staff
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('facilities')} className="hover:text-cyan-400 transition-colors">
                  Facility Tour
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-3">
            <p className="text-white font-extrabold text-xs uppercase tracking-wider">Operating Hours</p>
            <ul className="space-y-2 text-slate-400">
              <li className="flex justify-between border-b border-slate-900 pb-1">
                <span>Mon - Fri:</span>
                <span className="text-white font-semibold">05:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-900 pb-1">
                <span>Saturday:</span>
                <span className="text-white font-semibold">06:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-900 pb-1">
                <span>Sunday:</span>
                <span className="text-white font-semibold">07:00 AM - 08:00 PM</span>
              </li>
              <li className="pt-1 text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span> 24/7 VIP Keycard Access
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3">
            <p className="text-white font-extrabold text-xs uppercase tracking-wider">Gym Location</p>
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>450 Athletic Boulevard, Suite 100, Performance District</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>(555) 890-AURA (2872)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@auragym.com</span>
              </p>
            </div>
            <button
              onClick={onOpenDayPass}
              className="mt-2 w-full py-2 bg-blue-600/20 hover:bg-blue-600/30 text-cyan-300 font-bold rounded-lg border border-blue-500/30 transition-colors text-center"
            >
              Get Free 1-Day Pass
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Aura Gym & Fitness Studio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400">Guest Rules</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
