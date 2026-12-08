
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import TeacherSection from "@/components/ui/TeacherSection/TeacherSection";

import { topTeachers } from "./teachers.data";

function TopTeachers() {
  const navigate = useNavigate();
  const labels = dictionary.home.topTeachers;

  const handleViewProfile = (teacherId: string) => {
    navigate(
      ROUTES.TEACHER_PROFILE.replace(
        ":id",
        encodeURIComponent(teacherId),
      ),
    );
  };

  return (
    <TeacherSection
      title={labels.title}
      description={labels.description}
      teachers={topTeachers}
      viewAllLabel={dictionary.common.viewAll}
      viewAllPath={ROUTES.SEARCH}
      onTeacherClick={handleViewProfile}
    />
  );
}

export default TopTeachers;
