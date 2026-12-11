export interface TeacherProfileReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface TeacherDocument {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "approved" | "pending" | "rejected";
}

export interface TeacherPublicProfile {
  id: string;
  userId: string;
  documents?: TeacherDocument[];
  profileViews?: number;
  studentsCount?: number;
  responseTime?: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  experiences?: TeacherExperience[];
  skillId: string;
  skillTitle: string;
  categoryTitle: string;

  introduction: string;
  experienceYears: number;

  teachingMode: "online" | "in-person" | "both";
  city?: string;
  address?: string;
  instituteName?: string;

  phoneNumber: string;
  pricePerSession?: number;

  rating: number;
  reviewsCount: number;

  isVerified: boolean;
  isPopular: boolean;

  status: "pending" | "approved" | "rejected" | "suspended";
  createdAt: string;

  about: string;
  education?: string[];
  specialties?: string[];

  reviews: TeacherProfileReview[];
}

export interface TeacherExperience {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}
