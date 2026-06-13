export interface User {
  id: string;
  email: string;
  role: 'admin' | 'superadmin';
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  category: 'General News' | 'Brainiacs (Study)';
  excerpt: string;
  image_url?: string;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface Programme {
  id: string;
  title: string;
  type: 'Academic Institutions' | 'Research Centres' | "Women's Projects";
  description: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Donation {
  id: string;
  category: 'Building Construction' | 'Food' | 'Others';
  amount: number;
  donor_name?: string;
  donor_whatsapp?: string;
  dua_request?: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
}

export interface Subscriber {
  id: string;
  name: string;
  whatsapp_number: string;
  email?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Admission {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  programme: 'Madrasaa' | "Women's College";
  status: 'pending' | 'under_review' | 'accepted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  student_name: string;
  year: number;
  description: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Alumni {
  id: string;
  name: string;
  graduation_year: number;
  current_role: string;
  testimonial: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}
