import { createBrowserRouter } from "react-router-dom";

import { ROUTES } from "./paths";

import MainLayout from "@/app/layouts/MainLayout/MainLayout";
import AuthLayout from "@/app/layouts/AuthLayout/AuthLayout";
import TeacherPanelLayout from "@/app/layouts/TeacherPanelLayout/TeacherPanelLayout";
import FavoritesPage from "@/pages/favorites/FavoritesPage";
import UserAuthGuard from "@/app/guards/UserAuthGuard";
import TeacherAuthGuard from "@/app/guards/TeacherAuthGuard";
import TeacherRegisterPage from "@/pages/teacher-auth/register/TeacherRegisterPage";
import HomePage from "@/pages/home/HomePage";
import CategoriesPage from "@/pages/categories/CategoriesPage";
import CategoryDetailPage from "@/pages/category-detail/CategoryDetailPage";
import SearchPage from "@/pages/search/SearchPage";
import TeacherProfilePage from "@/pages/teacher-profile/TeacherProfilePage";
import TeacherLoginPage from "@/pages/teacher-auth/login/TeacherLoginPage";
import TeacherOtpPage from "@/pages/teacher-auth/verify/TeacherOtpPage";
import UserAccountPage from "@/pages/user-account/UserAccountPage";
import UserLoginPage from "@/pages/user-account/login/UserLoginPage";
import UserOtpPage from "@/pages/user-account/verify/UserOtpPage";
import TeacherDashboardPage from "@/pages/teacher-panel/dashboard/TeacherDashboardPage";
import UserCompleteProfilePage from "@/pages/user-account/complete-profile/UserCompleteProfilePage";
import TeacherProfileManagementPage from "@/pages/teacher-panel/profile-management/TeacherProfileManagementPage";
import TeacherReviewsPage from "@/pages/teacher-panel/reviews/TeacherReviewsPage";
import TeacherDocumentsPage from "@/pages/teacher-panel/documents/TeacherDocumentsPage";
import TeacherSettingsPage from "@/pages/teacher-panel/settings/TeacherSettingsPage";
import SupportPage from "@/pages/support/SupportPage";
import TermsPage from "@/pages/terms/TermsPage";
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
      { path: ROUTES.TERMS, element: <TermsPage /> },
      { path: ROUTES.PRIVACY, element: <TemporaryPage /> },
      { path: ROUTES.SUPPORT, element: <SupportPage /> },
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
      { path: ROUTES.TEACHER_LOGIN, element: <TeacherLoginPage /> },
      { path: ROUTES.TEACHER_OTP, element: <TeacherOtpPage /> },
      { path: ROUTES.TEACHER_REGISTER, element: <TeacherRegisterPage /> },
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
          { path: ROUTES.TEACHER_DASHBOARD, element: <TeacherDashboardPage /> },
          {
            path: ROUTES.TEACHER_PROFILE_MANAGEMENT,
            element: <TeacherProfileManagementPage />,
          },
          {
            path: ROUTES.TEACHER_REVIEWS,
            element: <TeacherReviewsPage />,
          },
          {
            path: ROUTES.TEACHER_DOCUMENTS,
            element: <TeacherDocumentsPage />,
          },
          { path: ROUTES.TEACHER_SETTINGS, element: <TeacherSettingsPage /> },
        ],
      },
    ],
  },

  { path: ROUTES.NOT_FOUND, element: <TemporaryPage /> },
]);
