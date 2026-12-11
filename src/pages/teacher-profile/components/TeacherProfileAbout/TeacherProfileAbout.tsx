import { Card, Tag } from "antd";
import { dictionary } from "@/dictionaries";

import type { TeacherPublicProfile } from "@/features/teachers/types/teacher-public-profile.types";

import "./TeacherProfileAbout.css";
import TeacherProfileExperience from "../TeacherProfileExperience/TeacherProfileExperience";

interface TeacherProfileAboutProps {
  teacher: TeacherPublicProfile;
}

function TeacherProfileAbout({ teacher }: TeacherProfileAboutProps) {
  return (
    <Card className="teacher-profile-about" bordered={false}>
      <div className="teacher-profile-about__content">
        <h3 className="teacher-profile-about__title">
          {dictionary.teacher.profile.about}
        </h3>

        <p className="teacher-profile-about__description">
          {teacher.about || dictionary.teacher.profile.noIntroduction}
        </p>
        {teacher.specialties && teacher.specialties.length > 0 && (
          <div className="teacher-profile-about__skills">
            {teacher.specialties.map((specialty) => (
              <Tag key={specialty} className="teacher-profile-about__skill">
                {specialty}
              </Tag>
            ))}
          </div>
        )}
        <TeacherProfileExperience experiences={teacher.experiences} />
      </div>
    </Card>
  );
}

export default TeacherProfileAbout;
