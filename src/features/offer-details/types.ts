
export interface OfferDetail {
  id: number;
  title: string;
  description: string;
  skills: string[];
  delegatorName: string;
  budget: string;
  deadline: string;
  image?: string;
}

export interface CollaborationReview {
  id: number;
  authorName: string;
  authorRole: string;
  date: string;
  rating: number;
  comment: string;
  avatar?: string;
}

export interface OfferAttachment {
  id: number;
  fileName: string;
  fileUrl?: string;
}
