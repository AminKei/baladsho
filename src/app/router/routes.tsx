import { createBrowserRouter } from "react-router-dom";

import { ROUTES } from "./paths";

import MainLayout from "@/app/layouts/MainLayout/MainLayout";
import AuthLayout from "@/app/layouts/AuthLayout/AuthLayout";
import TeacherPanelLayout from "@/app/layouts/TeacherPanelLayout/TeacherPanelLayout";
import FavoritesPage from "@/pages/favorites/FavoritesPage";
import UserAuthGuard from "@/app/guards/UserAuthGuard";
import TeacherAuthGuard from "@/app/guards/TeacherAuthGuard";

import HomePage from "@/pages/home/HomePage";
import CategoriesPage from "@/pages/categories/CategoriesPage";
import CategoryDetailPage from "@/pages/category-detail/CategoryDetailPage";
import SearchPage from "@/pages/search/SearchPage";
import TeacherProfilePage from "@/pages/teacher-profile/TeacherProfilePage";

import UserAccountPage from "@/pages/user-account/UserAccountPage";
import UserLoginPage from "@/pages/user-account/login/UserLoginPage";
import UserOtpPage from "@/pages/user-account/verify/UserOtpPage";
import UserCompleteProfilePage from "@/pages/user-account/complete-profile/UserCompleteProfilePage";
function TemporaryPage() {
  return <div />;
}

export const router = createBrowserRouter([
  // Public pages
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.SEARCH, element: <SearchPage /> },
      { path: ROUTES.CATEGORIES, element: <CategoriesPage /> },
      { path: ROUTES.CATEGORY_DETAIL, element: <CategoryDetailPage /> },
      { path: ROUTES.TEACHER_PROFILE, element: <TeacherProfilePage /> },
      { path: ROUTES.USER_PROFILE, element: <UserAccountPage /> },
      { path: ROUTES.TERMS, element: <TemporaryPage /> },
      { path: ROUTES.PRIVACY, element: <TemporaryPage /> },
      { path: ROUTES.SUPPORT, element: <TemporaryPage /> },
      { path: ROUTES.FAVORITES, element: <FavoritesPage /> },
    ],
  },

  // Authentication pages
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.USER_LOGIN, element: <UserLoginPage /> },
      {
        path: ROUTES.USER_COMPLETE_PROFILE,
        element: <UserCompleteProfilePage />,
      },
      { path: ROUTES.USER_OTP, element: <UserOtpPage /> },
      { path: ROUTES.TEACHER_LOGIN, element: <TemporaryPage /> },
      { path: ROUTES.TEACHER_OTP, element: <TemporaryPage /> },
      { path: ROUTES.TEACHER_REGISTER, element: <TemporaryPage /> },
    ],
  },

  // User protected pages
  {
    element: <UserAuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [],
      },
    ],
  },

  // Teacher protected pages
  {
    element: <TeacherAuthGuard />,
    children: [
      {
        element: <TeacherPanelLayout />,
        children: [
          { path: ROUTES.TEACHER_DASHBOARD, element: <TemporaryPage /> },
          {
            path: ROUTES.TEACHER_PROFILE_MANAGEMENT,
            element: <TemporaryPage />,
          },
          { path: ROUTES.TEACHER_REVIEWS, element: <TemporaryPage /> },
          { path: ROUTES.TEACHER_DOCUMENTS, element: <TemporaryPage /> },
          { path: ROUTES.TEACHER_SETTINGS, element: <TemporaryPage /> },
        ],
      },
    ],
  },

  { path: ROUTES.NOT_FOUND, element: <TemporaryPage /> },
]);
