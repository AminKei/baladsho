export type TeacherStatus =
  | "draft"
  | "pending"
  | "approved"
  | "rejected"
  | "suspended"
  | "inactive";

export type TeachingMode = "online" | "in-person" | "both";

export type TeacherModeFilter = "all" | "online" | "in-person";

export interface TeacherProfile {
  id: string;
  userId: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  introduction?: string;
  experienceYears?: number;
  teachingMode: TeachingMode;
  city?: string;
  skillId?: string;
  status: TeacherStatus;
  createdAt: string;
}