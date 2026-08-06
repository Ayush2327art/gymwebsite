export type ClassCategory = 'All' | 'Strength' | 'HIIT' | 'Cardio' | 'Yoga' | 'Boxing' | 'Recovery';

export interface ClassSession {
  id: string;
  title: string;
  category: ClassCategory;
  trainerName: string;
  trainerAvatar: string;
  time: string;
  day: string; // 'Monday', 'Tuesday', etc.
  durationMinutes: number;
  intensity: 1 | 2 | 3 | 4 | 5;
  capacity: number;
  bookedCount: number;
  room: string;
  description: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  image: string;
  experienceYears: number;
  availableSlots: string[];
  certifications: string[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPriceMonthlyEquivalent: number;
  popular?: boolean;
  features: string[];
  perks: string[];
  buttonText: string;
}

export interface Facility {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  features: string[];
  equipment: string[];
}

export interface ExerciseItem {
  id: string;
  name: string;
  targetGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string;
  setsReps: string;
  description: string;
  tips: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  metric: string;
  timeframe: string;
  rating: number;
}

export interface DayPassTicket {
  ticketNumber: string;
  guestName: string;
  email: string;
  phone: string;
  visitDate: string;
  timeSlot: string;
  qrCodeSeed: string;
  issueDate: string;
}
