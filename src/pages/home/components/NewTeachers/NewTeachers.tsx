
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import TeacherSection from "@/components/ui/TeacherSection/TeacherSection";

import { newTeachers } from "./teachers.data";

function NewTeachers() {
  const navigate = useNavigate();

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
      title={dictionary.home.newTeachers}
      description={dictionary.home.newTeachersDescription}
      teachers={newTeachers}
      badgeLabel={dictionary.home.newTeacherBadge}
      viewAllLabel={dictionary.common.viewAll}
      viewAllPath={ROUTES.SEARCH}
      onTeacherClick={handleViewProfile}
    />
  );
}

export default NewTeachers;
