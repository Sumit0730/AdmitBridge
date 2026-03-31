export interface College {
  id: string;
  name: string;
  location: string;
  city: string;
  state: string;
  description: string;
  isClient: boolean;
  logo: string;
  image: string;
  fees: string;
  rating: number;
  establishmentYear: number;
  courses: string[];
  entranceExams: string[];
  deadline: string; // ISO date string
  brochureUrl: string;
  fullDetails: string;
}

export interface UserInteraction {
  userId: string;
  step: 'form_started' | 'form_completed' | 'listing_viewed' | 'applied' | 'receipt_uploaded';
  timestamp: string;
  details?: string;
}

export interface Institute {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  primaryColor: string;
  fontFamily?: string;
  backgroundImage?: string;
}

export type UserRole = 'superadmin' | 'admin' | 'agent' | 'counsellor' | 'student' | 'institute';
