export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface ExpertItem {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface BlogPostItem {
  id: number;
  title: string;
  date: string;
  image: string;
  category: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
  subText: string;
}
