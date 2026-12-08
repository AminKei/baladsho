export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  skillsCount: number;
  teachersCount: number;
  isPopular: boolean;
  isActive: boolean;
  order: number;
}