export interface Offer {
  id: number;
  title: string;
  description: string;
  image: string;
  skills: string[];
  minBudget: number;
  maxBudget: number;
  deadline: string;
  availableTasks: number;
}

export interface TaskDetail {
  title: string;
  image?: string;
  description: string;
  skills: string[];
  minBudget: number;
  maxBudget: number;
  deadline: string;
}

export interface Applicant {
  id: number;
  name: string;
  image: string;
  expertise: string;
  rating: number;
  reviews: number;
  score: number;
  description: string;
}

export interface ApplicantTab {
  id: string;
  label: string;
  task: TaskDetail;
  applicants: Applicant[];
}