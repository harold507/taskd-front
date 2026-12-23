
export interface OfferCategory {
  id: number;
  name: string;
}

export interface AvailableOffer {
  id: number;
  title: string;
  description: string;
  skills: string[];
  price: string;
  deadline: string;
  companyName: string;
  companyLogo?: string;
  image?: string;
}
