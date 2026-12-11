
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import TeacherProfileHeader from "./components/TeacherProfileHeader/TeacherProfileHeader";
import TeacherProfileInfo from "./components/TeacherProfileInfo/TeacherProfileInfo";
import TeacherProfileAbout from "./components/TeacherProfileAbout/TeacherProfileAbout";
import TeacherProfileTeachingInfo from "./components/TeacherProfileTeachingInfo/TeacherProfileTeachingInfo";
import TeacherProfileReviews from "./components/TeacherProfileReviews/TeacherProfileReviews";
import TeacherProfileContact from "./components/TeacherProfileContact/TeacherProfileContact";
import TeacherReportModal, {
  type TeacherReportPayload,
} from "./components/TeacherReportModal/TeacherReportModal";

import { teacherProfileData } from "./teacher-profile.data";

import "./TeacherProfilePage.css";
import TeacherProfileDocuments from "./components/TeacherProfileDocuments.tsx/TeacherProfileDocuments";

function TeacherProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [isFavorite, setIsFavorite] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // اطلاعات آزمایشی مدرس؛ بعداً از API دریافت می‌شود.
  const teacher =
    teacherProfileData.id === id
      ? teacherProfileData
      : teacherProfileData;

  const handleBack = () => {
    navigate(-1);
  };

  const handleReport = () => {
    setIsReportOpen(true);
  };

  const handleCloseReport = () => {
    setIsReportOpen(false);
  };

  const handleReportSubmit = (payload: TeacherReportPayload) => {
    // فعلاً فقط برای تست؛ پس از آماده‌شدن بک‌اند به API متصل می‌شود.
    console.log("Teacher report:", {
      teacherId: teacher.id,
      ...payload,
    });

    setIsReportOpen(false);
  };

  const handleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <div className="teacher-profile-page" dir="rtl">
      <TeacherProfileHeader
        onBack={handleBack}
        onReport={handleReport}
      />

      <div className="teacher-profile-page__content">
        <TeacherProfileInfo teacher={teacher} />

        <TeacherProfileTeachingInfo teacher={teacher} />

        <TeacherProfileAbout teacher={teacher} />

        <TeacherProfileDocuments
          documents={teacher.documents}
        />

        <TeacherProfileReviews
          reviews={teacher.reviews}
          rating={teacher.rating}
          reviewsCount={teacher.reviewsCount}
        />

        <TeacherProfileContact
          phoneNumber={teacher.phoneNumber}
          isFavorite={isFavorite}
          onReport={handleReport}
          onFavorite={handleFavorite}
        />
      </div>

      <TeacherReportModal
        open={isReportOpen}
        onClose={handleCloseReport}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
}

export default TeacherProfilePage;
