import React, { useState } from 'react';
import { DayPassTicket } from '../types';
import { Ticket, X, CheckCircle, QrCode, Download, Printer, Sparkles, Zap, Shield, Calendar, User, Mail, Phone } from 'lucide-react';

interface DayPassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DayPassModal: React.FC<DayPassModalProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [workoutFocus, setWorkoutFocus] = useState('Strength & Turf');
  const [visitTime, setVisitTime] = useState('09:00 AM');
  
  const [ticket, setTicket] = useState<DayPassTicket | null>(null);

  if (!isOpen) return null;

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !email) return;

    const randomId = 'AURA-' + Math.floor(100000 + Math.random() * 900000);
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newTicket: DayPassTicket = {
      ticketNumber: randomId,
      guestName,
      email,
      phone: phone || '(555) 019-2831',
      visitDate: 'Tomorrow (' + today + ')',
      timeSlot: visitTime,
      qrCodeSeed: randomId + '-' + guestName.replace(/\s+/g, ''),
      issueDate: today,
    };

    setTicket(newTicket);
  };

  const handleReset = () => {
    setTicket(null);
    setGuestName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-slate-900 text-white rounded-3xl max-w-lg w-full border border-blue-500/30 shadow-2xl overflow-hidden relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {!ticket ? (
          /* FORM STATE */
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-blue-500/20 text-cyan-300 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
                <Ticket className="w-3.5 h-3.5 text-cyan-400" /> Complimentary VIP Pass
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                CLAIM YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">1-DAY VIP PASS</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Experience full access to our weight arena, high-altitude cardio deck, infrared saunas, and 1 group class.
              </p>
            </div>

            <form onSubmit={handleGeneratePass} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-400" /> Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-400" /> Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-blue-400" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Primary Workout Focus
                  </label>
                  <select
                    value={workoutFocus}
                    onChange={(e) => setWorkoutFocus(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Strength & Turf">Strength & Turf Zone</option>
                    <option value="HIIT & Cardio">HIIT & Cardio Deck</option>
                    <option value="Boxing & Combat">Boxing & Combat</option>
                    <option value="Sauna & Recovery">Sauna & Cold Plunge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Preferred Visit Slot
                  </label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="07:00 AM">Morning (07:00 AM)</option>
                    <option value="12:00 PM">Midday (12:00 PM)</option>
                    <option value="05:30 PM">Evening (05:30 PM)</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 text-[11px] text-slate-300 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Valid for first-time guests. Includes locker & towel service.</span>
              </div>

              <button
                type="submit"
                id="generate-pass-submit-btn"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-cyan-200 fill-current" />
                <span>Generate Digital Pass Ticket</span>
              </button>
            </form>
          </div>
        ) : (
          /* GENERATED TICKET PASS STATE */
          <div className="p-6 sm:p-8 space-y-6 animate-scaleUp">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase text-white">VIP GUEST PASS ACTIVATED</h3>
              <p className="text-xs text-slate-400">Present this ticket at the front desk upon arrival</p>
            </div>

            {/* Ticket Graphic Card */}
            <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 rounded-2xl border-2 border-dashed border-blue-500/50 shadow-2xl space-y-6">
              
              {/* Ticket Top Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <span className="font-black text-sm tracking-widest text-white uppercase">AURA VIP PASS</span>
                </div>
                <span className="bg-blue-600 text-white text-[10px] font-mono font-extrabold px-2.5 py-1 rounded">
                  {ticket.ticketNumber}
                </span>
              </div>

              {/* Ticket Fields */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Guest Holder</p>
                  <p className="font-extrabold text-white text-sm">{ticket.guestName}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Target Focus</p>
                  <p className="font-extrabold text-cyan-300 text-sm">{workoutFocus}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Valid Visit Window</p>
                  <p className="font-semibold text-slate-200">{ticket.visitDate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Time Slot</p>
                  <p className="font-semibold text-slate-200">{ticket.timeSlot}</p>
                </div>
              </div>

              {/* QR & Barcode Section */}
              <div className="bg-white p-4 rounded-xl text-slate-900 flex items-center justify-between gap-4">
                <div className="p-1 bg-slate-100 rounded-lg border border-slate-300 shrink-0">
                  <QrCode className="w-16 h-16 text-slate-900" />
                </div>
                <div className="flex-1 space-y-1 text-center sm:text-right">
                  <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">AURA SCANNER QR</p>
                  <p className="text-[11px] font-mono font-bold text-slate-800">{ticket.ticketNumber}</p>
                  <p className="text-[9px] text-emerald-600 font-bold">STATUS: READY FOR CHECK-IN</p>
                </div>
              </div>

              {/* Ticket Bottom Decorative Notch */}
              <div className="text-[10px] text-slate-500 text-center font-mono">
                Issued on {ticket.issueDate} • Aura Gym & Fitness Studio
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => alert(`Guest pass ${ticket.ticketNumber} downloaded as PDF ticket!`)}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs uppercase border border-slate-700 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-blue-400" /> Download Pass
              </button>
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
              >
                <Printer className="w-4 h-4 text-cyan-200" /> Print Ticket
              </button>
            </div>

            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-white underline font-medium"
              >
                Claim another pass
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
