export const ROUTES = {
  HOME: "/",
  SEARCH: "/search",
  CATEGORIES: "/categories",
  CATEGORY_DETAIL: "/categories/:slug",
  TEACHER_PROFILE: "/teachers/:id",
  FAVORITES: "/favorites",

  USER_LOGIN: "/account/login",
  USER_OTP: "/account/verify",
  USER_COMPLETE_PROFILE: "/account/complete-profile",
  USER_PROFILE: "/account",
  TEACHER_LOGIN: "/teacher/login",
  TEACHER_OTP: "/teacher/verify",
  TEACHER_REGISTER: "/teacher/register",
  TEACHER_DASHBOARD: "/teacher/dashboard",
  TEACHER_PROFILE_MANAGEMENT: "/teacher/profile",
  TEACHER_REVIEWS: "/teacher/reviews",
  TEACHER_DOCUMENTS: "/teacher/documents",
  TEACHER_SETTINGS: "/teacher/settings",

  TERMS: "/terms",
  PRIVACY: "/privacy",
  SUPPORT: "/support",

  NOT_FOUND: "*",
} as const;
