import MobileContainer from "@/components/common/MobileContainer/MobileContainer";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/router/paths";

import "./TeacherPanelLayout.css";

const panelTabs = [
  {
    label: "داشبورد",
    path: ROUTES.TEACHER_DASHBOARD,
  },
  {
    label: "نظرات",
    path: ROUTES.TEACHER_REVIEWS,
  },
  {
    label: "مدارک",
    path: ROUTES.TEACHER_DOCUMENTS,
  },
  {
    label: "تنظیمات",
    path: ROUTES.TEACHER_SETTINGS,
  },
];

function TeacherPanelLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const isDashboardActive =
    location.pathname === ROUTES.TEACHER_DASHBOARD ||
    location.pathname === ROUTES.TEACHER_PROFILE_MANAGEMENT;

  return (
    <MobileContainer>
      <main className="teacher-panel-layout">
        <header className="teacher-panel-layout__header">
          <button
            type="button"
            className="teacher-panel-layout__back"
            onClick={() => navigate(ROUTES.HOME)}
            aria-label="بازگشت به صفحه اصلی"
          >
            ‹
          </button>

          <div className="teacher-panel-layout__header-info">
            <strong>پنل مدرس</strong>
            <span>مدیریت حساب و پروفایل مدرس</span>
          </div>

          <span className="teacher-panel-layout__status">
            <span />
            در حال بررسی
          </span>
        </header>

        <nav
          className="teacher-panel-layout__tabs"
          aria-label="بخش‌های پنل مدرس"
        >
          {panelTabs.map((tab) => {
            const isActive =
              tab.path === ROUTES.TEACHER_DASHBOARD
                ? isDashboardActive
                : location.pathname === tab.path;

            return (
              <button
                key={tab.path}
                type="button"
                className={`teacher-panel-layout__tab ${
                  isActive ? "teacher-panel-layout__tab--active" : ""
                }`}
                onClick={() => navigate(tab.path)}
                aria-current={isActive ? "page" : undefined}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <Outlet />
      </main>
    </MobileContainer>
  );
}

export default TeacherPanelLayout;
