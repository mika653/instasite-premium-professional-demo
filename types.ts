
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Clinic {
  name: string;
  address: string;
  phone: string;
  hours: string;
  affiliations: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title?: string;
  image?: string;
}
