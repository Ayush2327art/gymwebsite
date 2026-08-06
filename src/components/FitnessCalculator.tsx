import React, { useState } from 'react';
import { EXERCISES_DATA } from '../data/gymData';
import { Calculator, Activity, Dumbbell, Sparkles, Target, Zap, ChevronRight, Scale, PieChart } from 'lucide-react';

export const FitnessCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'macro' | 'exercise'>('macro');

  // Macro Calculator State
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(26);
  const [heightCm, setHeightCm] = useState<number>(178);
  const [weightKg, setWeightKg] = useState<number>(76);
  const [activityLevel, setActivityLevel] = useState<number>(1.55); // Moderate active
  const [goal, setGoal] = useState<'fat_loss' | 'maintain' | 'muscle_gain'>('fat_loss');

  // Exercise Finder State
  const [selectedMuscle, setSelectedMuscle] = useState<'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core'>('Chest');

  // Calculate BMI
  const heightM = heightCm / 100;
  const bmi = heightM > 0 ? (weightKg / (heightM * heightM)).toFixed(1) : '0';
  const bmiVal = parseFloat(bmi);

  let bmiCategory = 'Normal Weight';
  let bmiColor = 'text-emerald-600 bg-emerald-50 border-emerald-200';
  if (bmiVal < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-amber-600 bg-amber-50 border-amber-200';
  } else if (bmiVal >= 25 && bmiVal < 29.9) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-amber-600 bg-amber-50 border-amber-200';
  } else if (bmiVal >= 30) {
    bmiCategory = 'Obese';
    bmiColor = 'text-rose-600 bg-rose-50 border-rose-200';
  }

  // Calculate BMR (Mifflin-St Jeor)
  let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  bmr = gender === 'male' ? bmr + 5 : bmr - 161;

  // Calculate TDEE
  const tdee = Math.round(bmr * activityLevel);

  // Target Calories based on Goal
  let targetCalories = tdee;
  if (goal === 'fat_loss') targetCalories = Math.round(tdee * 0.8); // 20% deficit
  if (goal === 'muscle_gain') targetCalories = Math.round(tdee * 1.15); // 15% surplus

  // Macro Splits (Protein: 30%, Carbs: 40%, Fat: 30%)
  const proteinGrams = Math.round((targetCalories * 0.3) / 4);
  const carbGrams = Math.round((targetCalories * 0.4) / 4);
  const fatGrams = Math.round((targetCalories * 0.3) / 9);

  const filteredExercises = EXERCISES_DATA.filter((e) => e.targetGroup === selectedMuscle);

  return (
    <section id="calculator" className="py-20 bg-slate-50 text-slate-900 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-300 text-blue-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-blue-600" /> Interactive Fitness Diagnostics
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            MACRO & <span className="text-blue-600">WORKOUT TARGETS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Diagnose your daily caloric needs, calculate precise macro ratios, and explore form execution guidelines for specific muscle groups.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-200/80 p-1.5 rounded-2xl flex items-center gap-2 border border-slate-300">
            <button
              onClick={() => setActiveTab('macro')}
              id="tab-macro-calculator"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                activeTab === 'macro'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-300/50'
              }`}
            >
              <Scale className="w-4 h-4" /> BMI & Macro Calculator
            </button>
            <button
              onClick={() => setActiveTab('exercise')}
              id="tab-exercise-finder"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                activeTab === 'exercise'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-300/50'
              }`}
            >
              <Dumbbell className="w-4 h-4" /> Target Muscle Guide
            </button>
          </div>
        </div>

        {/* TAB 1: MACRO & BMI CALCULATOR */}
        {activeTab === 'macro' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Panel */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" /> Enter Body Parameters
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Gender */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-2">Gender</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setGender('male')}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        gender === 'male'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      Male
                    </button>
                    <button
                      onClick={() => setGender('female')}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        gender === 'female'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      Female
                    </button>
                  </div>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-2">Age (Years)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Math.max(10, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Sliders for Height & Weight */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Height:</span>
                    <span className="text-blue-600">{heightCm} cm</span>
                  </div>
                  <input
                    type="range"
                    min="140"
                    max="220"
                    value={heightCm}
                    onChange={(e) => setHeightCm(parseInt(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Weight:</span>
                    <span className="text-blue-600">{weightKg} kg ({Math.round(weightKg * 2.20462)} lbs)</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="160"
                    value={weightKg}
                    onChange={(e) => setWeightKg(parseInt(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-2">Weekly Activity Level</label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(parseFloat(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={1.2}>Sedentary (Office job, minimal exercise)</option>
                  <option value={1.375}>Light Active (1-2 workouts / week)</option>
                  <option value={1.55}>Moderate Active (3-5 workouts / week)</option>
                  <option value={1.725}>High Athlete (6-7 intense sessions / week)</option>
                </select>
              </div>

              {/* Primary Fitness Goal */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-2">Primary Goal</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setGoal('fat_loss')}
                    className={`p-2.5 rounded-xl text-[11px] font-extrabold uppercase border transition-all text-center ${
                      goal === 'fat_loss'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    Fat Loss (-20%)
                  </button>
                  <button
                    onClick={() => setGoal('maintain')}
                    className={`p-2.5 rounded-xl text-[11px] font-extrabold uppercase border transition-all text-center ${
                      goal === 'maintain'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    Maintenance
                  </button>
                  <button
                    onClick={() => setGoal('muscle_gain')}
                    className={`p-2.5 rounded-xl text-[11px] font-extrabold uppercase border transition-all text-center ${
                      goal === 'muscle_gain'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    Hypertrophy (+15%)
                  </button>
                </div>
              </div>
            </div>

            {/* Results Output Panel */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* BMI Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-blue-600" />
                    <h4 className="text-sm font-bold text-slate-900 uppercase">Body Mass Index (BMI)</h4>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${bmiColor}`}>
                    {bmiCategory}
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">{bmi}</span>
                  <span className="text-xs text-slate-500 font-semibold">kg/m²</span>
                </div>

                {/* BMI Visual Progress bar */}
                <div className="space-y-1">
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                    <div className="bg-amber-400 h-full w-[25%]" title="Underweight (<18.5)" />
                    <div className="bg-emerald-500 h-full w-[35%]" title="Normal (18.5 - 24.9)" />
                    <div className="bg-amber-500 h-full w-[20%]" title="Overweight (25 - 29.9)" />
                    <div className="bg-rose-500 h-full w-[20%]" title="Obese (>30)" />
                  </div>
                  <p className="text-[10px] text-slate-400 text-right">Standard Adult Scale</p>
                </div>
              </div>

              {/* Daily Target Calorie & Macro Card */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">Recommended Daily Energy Target</p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-black text-white">{targetCalories}</span>
                      <span className="text-xs font-bold text-slate-400">kcal / day</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">Base BMR: {Math.round(bmr)} kcal</p>
                    <p className="text-[10px] text-slate-400">TDEE Maintenance: {tdee} kcal</p>
                  </div>
                </div>

                {/* Macros Breakdown */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80">
                    <p className="text-[10px] font-bold text-blue-400 uppercase">Protein (30%)</p>
                    <p className="text-xl font-black text-white">{proteinGrams}g</p>
                    <p className="text-[10px] text-slate-400">{proteinGrams * 4} kcal</p>
                  </div>

                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80">
                    <p className="text-[10px] font-bold text-cyan-400 uppercase">Carbs (40%)</p>
                    <p className="text-xl font-black text-white">{carbGrams}g</p>
                    <p className="text-[10px] text-slate-400">{carbGrams * 4} kcal</p>
                  </div>

                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80">
                    <p className="text-[10px] font-bold text-amber-400 uppercase">Healthy Fats (30%)</p>
                    <p className="text-xl font-black text-white">{fatGrams}g</p>
                    <p className="text-[10px] text-slate-400">{fatGrams * 9} kcal</p>
                  </div>
                </div>

                {/* Goal Aura Class Suggestion */}
                <div className="bg-gradient-to-r from-blue-900/40 to-slate-800/60 p-4 rounded-xl border border-blue-500/30 flex items-center gap-3">
                  <Zap className="w-6 h-6 text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-white uppercase">Recommended Aura Class Match</p>
                    <p className="text-xs text-slate-300">
                      {goal === 'fat_loss' && 'Oxygen HIIT Pulse & Sled Turf Conditioning for max deficit burner.'}
                      {goal === 'maintain' && 'Hyper-Strength & Conditioning and Precision Boxing.'}
                      {goal === 'muscle_gain' && 'Heavy Barbell Sculpt & Hyper-Strength progressive overload.'}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: EXERCISE TARGET GUIDE */}
        {activeTab === 'exercise' && (
          <div className="space-y-8">
            {/* Body Target Selector Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'] as const).map((muscle) => (
                <button
                  key={muscle}
                  onClick={() => setSelectedMuscle(muscle)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                    selectedMuscle === muscle
                      ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {muscle} Focus
                </button>
              ))}
            </div>

            {/* Exercise List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredExercises.map((ex) => (
                <div
                  key={ex.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] font-extrabold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded uppercase">
                        {ex.difficulty}
                      </span>
                      <h4 className="text-lg font-black text-slate-900 mt-1">{ex.name}</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-blue-600 bg-blue-100/60 px-3 py-1 rounded-lg">
                        {ex.setsReps}
                      </p>
                      <p className="text-[10px] text-slate-400 font-semibold mt-1">Equip: {ex.equipment}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{ex.description}</p>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2">
                    <p className="text-[11px] font-extrabold text-slate-700 uppercase flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-blue-600" /> Key Form execution tips:
                    </p>
                    <ul className="space-y-1">
                      {ex.tips.map((tip, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
