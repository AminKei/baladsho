export interface UserProfile {
  firstName: string;
  lastName: string;
  avatar?: string;
  email?: string;
  city?: string;
  mobile?: string;
  joinedAt?: string;
  isActive?: boolean;
  savedCount?: number;
  reviewCount?: number;
  contactRequestCount?: number;
}