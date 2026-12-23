
export interface Collaborator {
  id: number;
  name: string;
  expertise: string;
  email: string;
  phone: string;
  quizScore: number;
}

export interface CollaboratorStat {
  id: number;
  label: string;
  value: number;
}

export interface Review {
  id: number;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Experience {
  id: number;
  company: string;
  position: string;
  period: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
}
