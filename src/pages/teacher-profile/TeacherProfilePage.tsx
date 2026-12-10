// import TeacherProfileHeader from "./components/TeacherProfileHeader/TeacherProfileHeader";
import { teacherProfile } from "./teacher-profile.data";

import "./TeacherProfilePage.css";

function TeacherProfilePage() {
  const teacher = teacherProfile;

  return (
    <main className="teacher-profile-page" dir="rtl">
      <div className="teacher-profile-page__content">
        {/* اطلاعات اصلی مدرس */}
        <section className="teacher-profile-page__section">
          {/* <TeacherProfileHeader teacher={teacher} /> */}
        </section>
        {/* شرایط و اطلاعات تدریس */}
        <section className="teacher-profile-page__section">
          {/* TeacherConditions */}
        </section>

        {/* درباره مدرس */}
        <section className="teacher-profile-page__section">
          {/* TeacherAbout */}
        </section>

        {/* سوابق تدریس و حرفه‌ای */}
        <section className="teacher-profile-page__section">
          {/* TeacherExperience */}
        </section>

        {/* مدارک و تأییدیه‌ها */}
        <section className="teacher-profile-page__section">
          {/* TeacherCertificates */}
        </section>

        {/* نظرات هنرجویان */}
        <section className="teacher-profile-page__section">
          {/* TeacherReviews */}
        </section>
      </div>

      {/* نوار ثابت پایین صفحه */}
      <div className="teacher-profile-page__actions">
        {/* TeacherProfileActions */}
      </div>
    </main>
  );
}

export default TeacherProfilePage;
