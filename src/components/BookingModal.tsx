import React, { useState } from 'react';
import { ClassSession, Trainer, MembershipPlan } from '../types';
import { X, CheckCircle, Calendar, Clock, User, Mail, Phone, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingItem: {
    type: 'class' | 'trainer' | 'membership';
    classSession?: ClassSession;
    trainer?: Trainer;
    plan?: MembershipPlan;
    isAnnual?: boolean;
  } | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, bookingItem }) => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState('09:00 AM');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen || !bookingItem) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !email) return;
    setConfirmed(true);
  };

  const handleReset = () => {
    setConfirmed(false);
    setUserName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  let title = 'RESERVE APPOINTMENT';
  let subtitle = 'Secure your spot with instant digital confirmation';

  if (bookingItem.type === 'class' && bookingItem.classSession) {
    title = `RESERVE ${bookingItem.classSession.title.toUpperCase()}`;
    subtitle = `Lead Coach: ${bookingItem.classSession.trainerName} • ${bookingItem.classSession.day} ${bookingItem.classSession.time}`;
  } else if (bookingItem.type === 'trainer' && bookingItem.trainer) {
    title = `BOOK 1-ON-1 WITH ${bookingItem.trainer.name.toUpperCase()}`;
    subtitle = `${bookingItem.trainer.role} • Personal Consultation`;
  } else if (bookingItem.type === 'membership' && bookingItem.plan) {
    title = `JOIN ${bookingItem.plan.name.toUpperCase()}`;
    subtitle = `${bookingItem.isAnnual ? 'Annual Billing' : 'Month-to-Month'} Tier • $${
      bookingItem.isAnnual ? bookingItem.plan.annualPriceMonthlyEquivalent : bookingItem.plan.monthlyPrice
    }/mo`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-slate-900 text-white rounded-3xl max-w-md w-full border border-blue-500/30 shadow-2xl overflow-hidden relative my-8">
        
        {/* Close button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 z-10 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmed ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <span className="bg-blue-500/20 text-cyan-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Instant Reservation
              </span>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-2">{title}</h3>
              <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Smith"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="jordan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {bookingItem.type === 'trainer' && bookingItem.trainer && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Preferred Day</label>
                    <select
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                    >
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="This Friday">This Friday</option>
                      <option value="Next Monday">Next Monday</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Time Slot</label>
                    <select
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                    >
                      {bookingItem.trainer.availableSlots.map((slot, idx) => (
                        <option key={idx} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-[11px] text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero hassle reservation. Calendar reminder will be emailed to you.</span>
              </div>

              <button
                type="submit"
                id="confirm-booking-submit-btn"
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4 text-cyan-200" />
                <span>Confirm Reservation</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="p-8 text-center space-y-6 animate-scaleUp">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">RESERVATION CONFIRMED</h3>
              <p className="text-xs text-slate-300 mt-2">
                Thank you, <span className="font-bold text-white">{userName}</span>!
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmation Code:</span>
                <span className="font-mono font-bold text-cyan-400">RES-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Target Item:</span>
                <span className="font-bold text-white">{title.replace('RESERVE ', '').replace('JOIN ', '')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmation Email:</span>
                <span className="text-slate-300 truncate">{email}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase rounded-xl border border-slate-700"
            >
              Done & Return to Gym Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
