export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

export interface StatProps {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
