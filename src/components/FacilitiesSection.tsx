import React, { useState } from 'react';
import { FACILITIES_DATA } from '../data/gymData';
import { Facility } from '../types';
import { Dumbbell, Sparkles, Check, ChevronRight, X, Maximize2 } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  return (
    <section id="facilities" className="py-20 bg-slate-100 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-300 text-blue-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Dumbbell className="w-3.5 h-3.5 text-blue-600" /> State-of-the-Art Infrastructure
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            ENGINEERED <span className="text-blue-600">FACILITIES & ZONES</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every square foot is architected for maximum focus and peak biomechanical efficiency.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FACILITIES_DATA.map((fac) => (
            <div
              key={fac.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Facility Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider shadow-md">
                    {fac.category}
                  </span>

                  <button
                    onClick={() => setSelectedFacility(fac)}
                    className="absolute bottom-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-xl backdrop-blur-md transition-colors"
                    title="View Full Gallery"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    {fac.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {fac.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 pt-2">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Key Zone Features:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {fac.features.map((feat, idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-blue-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Equipment Specs Footer */}
              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <span className="font-bold text-slate-700">Equipment: </span>
                    <span className="truncate">{fac.equipment.slice(0, 3).join(', ')}...</span>
                  </div>
                  <button
                    onClick={() => setSelectedFacility(fac)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 shrink-0"
                  >
                    <span>View Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Facility Specs Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="relative h-64 shrink-0">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 overflow-y-auto">
              <div>
                <span className="bg-blue-100 text-blue-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase">
                  {selectedFacility.category}
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">{selectedFacility.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{selectedFacility.description}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase">Available Equipment & Machines:</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {selectedFacility.equipment.map((eq, idx) => (
                    <div key={idx} className="bg-slate-100 p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800">
                      • {eq}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase">Zone Specifications:</h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  {selectedFacility.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
              <button
                onClick={() => setSelectedFacility(null)}
                className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl"
              >
                Close Specs
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
