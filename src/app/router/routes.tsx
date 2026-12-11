import { createBrowserRouter } from "react-router-dom";

import { ROUTES } from "./paths";

import MainLayout from "@/app/layouts/MainLayout/MainLayout";
import AuthLayout from "@/app/layouts/AuthLayout/AuthLayout";
import TeacherPanelLayout from "@/app/layouts/TeacherPanelLayout/TeacherPanelLayout";

import UserAuthGuard from "@/app/guards/UserAuthGuard";
import TeacherAuthGuard from "@/app/guards/TeacherAuthGuard";

import HomePage from "@/pages/home/HomePage";
import CategoriesPage from "@/pages/categories/CategoriesPage";
import CategoryDetailPage from "@/pages/category-detail/CategoryDetailPage";
import SearchPage from "@/pages/search/SearchPage";
import TeacherProfilePage from "@/pages/teacher-profile/TeacherProfilePage";
import TeachersPage from "@/pages/teachers/TeachersPage";

function TemporaryPage() {
  return <div />;
}

export const router = createBrowserRouter([
  // Public pages
  {
    element: <MainLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
      {
        path: ROUTES.SEARCH,
        element: <SearchPage />,
        
      },
      {
        path: ROUTES.CATEGORIES,
        element: <CategoriesPage />,
      },
      {
        path: ROUTES.CATEGORY_DETAIL,
        element: <CategoryDetailPage />,
      },
      {
        path: ROUTES.TEACHER_PROFILE,
        element: <TeacherProfilePage />,
      },
          {
        path: ROUTES.TEACHERS,
        element: <TeachersPage />,
      },
      {
        path: ROUTES.TERMS,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.PRIVACY,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.SUPPORT,
        element: <TemporaryPage />,
      },
    ],
  },

  // Authentication pages
  {
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.USER_LOGIN,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.USER_OTP,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.TEACHER_LOGIN,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.TEACHER_OTP,
        element: <TemporaryPage />,
      },
      {
        path: ROUTES.TEACHER_REGISTER,
        element: <TemporaryPage />,
      },
    ],
  },

  // User protected pages
  {
    element: <UserAuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: ROUTES.USER_PROFILE,
            element: <TemporaryPage />,
          },
          {
            path: ROUTES.FAVORITES,
            element: <TemporaryPage />,
          },
        ],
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
          {
            path: ROUTES.TEACHER_DASHBOARD,
            element: <TemporaryPage />,
          },
          {
            path: ROUTES.TEACHER_PROFILE_MANAGEMENT,
            element: <TemporaryPage />,
          },
          {
            path: ROUTES.TEACHER_REVIEWS,
            element: <TemporaryPage />,
          },
          {
            path: ROUTES.TEACHER_DOCUMENTS,
            element: <TemporaryPage />,
          },
          {
            path: ROUTES.TEACHER_SETTINGS,
            element: <TemporaryPage />,
          },
        ],
      },
    ],
  },

  // Not found
  {
    path: ROUTES.NOT_FOUND,
    element: <TemporaryPage />,
  },
]);
