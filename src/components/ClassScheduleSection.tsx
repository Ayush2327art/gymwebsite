import React, { useState } from 'react';
import { CLASSES_DATA, DAYS_OF_WEEK } from '../data/gymData';
import { ClassSession, ClassCategory } from '../types';
import { Flame, Clock, User, Search, MapPin, CheckCircle, Calendar, Sparkles, Filter } from 'lucide-react';

interface ClassScheduleSectionProps {
  onBookClass: (session: ClassSession) => void;
}

export const ClassScheduleSection: React.FC<ClassScheduleSectionProps> = ({ onBookClass }) => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [selectedCategory, setSelectedCategory] = useState<ClassCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories: ClassCategory[] = ['All', 'Strength', 'HIIT', 'Boxing', 'Cardio', 'Yoga', 'Recovery'];

  // Filter classes
  const filteredClasses = CLASSES_DATA.filter((cls) => {
    const matchesDay = cls.day === selectedDay;
    const matchesCategory = selectedCategory === 'All' || cls.category === selectedCategory;
    const matchesSearch =
      cls.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.trainerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.room.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDay && matchesCategory && matchesSearch;
  });

  return (
    <section id="classes" className="py-20 bg-slate-100 text-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-300 text-blue-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" /> High-Energy Group Sessions
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            LIVE CLASS <span className="text-blue-600 underline decoration-blue-400 decoration-4 underline-offset-8">SCHEDULE</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Choose your focus, reserve your spot in advance, and train alongside elite coaches in high-octane environment environments.
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 gap-2 no-scrollbar mb-6">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shrink-0 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Category Pill Filters & Search */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search class or trainer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Classes Grid */}
        {filteredClasses.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-800 text-base">No classes found for {selectedDay}</h3>
            <p className="text-xs text-slate-500">Try switching categories or clearing your search filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((cls) => {
              const spotsLeft = cls.capacity - cls.bookedCount;
              const isFull = spotsLeft <= 0;
              const capacityPercentage = Math.round((cls.bookedCount / cls.capacity) * 100);

              return (
                <div
                  key={cls.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Top Category Badge & Time */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {cls.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>{cls.time}</span>
                        <span className="text-slate-400">({cls.durationMinutes} min)</span>
                      </div>
                    </div>

                    {/* Class Title */}
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                      {cls.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                      {cls.description}
                    </p>

                    {/* Location & Intensity */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-medium">{cls.room}</span>
                      </div>

                      {/* Intensity Flame Meter */}
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">Intensity:</span>
                        {[1, 2, 3, 4, 5].map((level) => (
                          <Flame
                            key={level}
                            className={`w-3.5 h-3.5 ${
                              level <= cls.intensity
                                ? 'text-blue-600 fill-blue-600'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Trainer Info */}
                    <div className="flex items-center gap-3 mb-5">
                      <img
                        src={cls.trainerAvatar}
                        alt={cls.trainerName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="text-[11px] text-slate-400 font-semibold uppercase">Lead Instructor</p>
                        <p className="text-xs font-bold text-slate-800">{cls.trainerName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Capacity Bar & Action Button */}
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span className="text-slate-500">
                          {isFull ? 'Class Full' : `${spotsLeft} spots remaining`}
                        </span>
                        <span className="text-slate-700">{capacityPercentage}% Booked</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isFull ? 'bg-rose-500' : capacityPercentage > 80 ? 'bg-amber-500' : 'bg-blue-600'
                          }`}
                          style={{ width: `${capacityPercentage}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => onBookClass(cls)}
                      disabled={isFull}
                      id={`book-class-${cls.id}`}
                      className={`w-full py-2.5 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 ${
                        isFull
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-slate-900 hover:bg-blue-600 text-white shadow-md hover:shadow-blue-600/30'
                      }`}
                    >
                      {isFull ? (
                        'Class Full (Waitlist)'
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 text-cyan-400" /> Reserve My Spot
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
