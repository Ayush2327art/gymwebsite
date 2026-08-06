import React, { useState } from 'react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';
import { Check, Zap, Sparkles, Shield, Gift, ChevronDown, ChevronUp } from 'lucide-react';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan, isAnnual: boolean) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="memberships" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Transparent Pricing • Zero Hidden Fees
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            CHOOSE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">ATHLETIC TIER</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            All plans include full access to top-tier equipment, luxury locker rooms, and mobile app integration.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-bold uppercase ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              id="pricing-toggle-btn"
              className="relative w-14 h-8 bg-slate-800 rounded-full p-1 border border-slate-700 transition-colors focus:outline-none"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 transition-transform shadow-md ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-bold uppercase ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
                Annual Membership
              </span>
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPriceMonthlyEquivalent : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-gradient-to-b from-slate-800 via-slate-850 to-slate-900 border-2 border-blue-500 shadow-2xl shadow-blue-500/20 scale-105 z-10'
                    : 'bg-slate-800/60 border border-slate-700/80 hover:border-slate-600'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-extrabold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 fill-current" /> Most Popular Choice
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="mb-6">
                    <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">{plan.tagline}</p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-slate-700/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white">${price}</span>
                      <span className="text-slate-400 text-xs font-bold uppercase">/ month</span>
                    </div>
                    <p className="text-[11px] text-cyan-400 font-medium mt-1">
                      {isAnnual ? 'Billed annually ($' + price * 12 + '/yr)' : 'Billed month-to-month'}
                    </p>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Included Features:
                    </p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <div className="w-4 h-4 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Perks & Action */}
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  {plan.perks.length > 0 && (
                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 text-[11px] text-cyan-300">
                      <Gift className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{plan.perks[0]}</span>
                    </div>
                  )}

                  <button
                    onClick={() => onSelectPlan(plan, isAnnual)}
                    id={`select-plan-${plan.id}`}
                    className={`w-full py-3.5 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-blue-500/30'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Matrix Accordion Toggle */}
        <div className="max-w-4xl mx-auto bg-slate-800/40 rounded-2xl border border-slate-700/60 overflow-hidden">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="w-full p-5 flex items-center justify-between text-left focus:outline-none hover:bg-slate-800/80 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-blue-400" />
              <div>
                <h4 className="text-sm font-bold text-white uppercase">Detailed Feature Comparison</h4>
                <p className="text-xs text-slate-400">Compare sauna, guest passes, personal coaching across tiers</p>
              </div>
            </div>
            {showComparison ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {showComparison && (
            <div className="p-6 border-t border-slate-700/60 overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300">
                <thead>
                  <tr className="border-b border-slate-700 text-white uppercase">
                    <th className="py-3 px-2 font-extrabold">Feature / Benefit</th>
                    <th className="py-3 px-2 text-center font-extrabold text-slate-400">Essential</th>
                    <th className="py-3 px-2 text-center font-extrabold text-blue-400">Pro Athlete</th>
                    <th className="py-3 px-2 text-center font-extrabold text-cyan-400">Elite VIP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr>
                    <td className="py-3 px-2 font-medium">Gym Floor & Weights (24/7)</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">✓</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">✓</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">✓</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-medium">Group Fitness Classes (HIIT, Boxing)</td>
                    <td className="py-3 px-2 text-center text-slate-500">—</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">Unlimited</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">Unlimited + Priority</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-medium">Infrared Sauna & Cold Plunge</td>
                    <td className="py-3 px-2 text-center text-slate-500">—</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">✓</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">✓ Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-medium">1-on-1 Personal Training</td>
                    <td className="py-3 px-2 text-center text-slate-500">1 Consult</td>
                    <td className="py-3 px-2 text-center text-slate-500">Scan Only</td>
                    <td className="py-3 px-2 text-center text-cyan-300 font-bold">2 Sessions / Mo</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-medium">InBody 3D Composition Scans</td>
                    <td className="py-3 px-2 text-center text-slate-500">$25 / Scan</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">Quarterly</td>
                    <td className="py-3 px-2 text-center text-emerald-400 font-bold">Monthly</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-medium">Guest Passes</td>
                    <td className="py-3 px-2 text-center text-slate-500">—</td>
                    <td className="py-3 px-2 text-center text-slate-300">2 / Month</td>
                    <td className="py-3 px-2 text-center text-cyan-300 font-bold">Unlimited</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
