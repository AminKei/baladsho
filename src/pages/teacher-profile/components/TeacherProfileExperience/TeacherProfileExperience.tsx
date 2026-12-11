
import { Card, Timeline, Empty } from "antd";
import { dictionary } from "@/dictionaries";

import type { TeacherExperience } from "@/features/teachers/types/teacher-public-profile.types";

import "./TeacherProfileExperience.css";

interface TeacherProfileExperienceProps {
  experiences?: TeacherExperience[];
}

function TeacherProfileExperience({
  experiences = [],
}: TeacherProfileExperienceProps) {
  return (
    <Card
      className="teacher-profile-experience"
      bordered={false}
    >
      <h3 className="teacher-profile-experience__title">
        {dictionary.teacher.profile.professionalHistory}
      </h3>

      {experiences.length > 0 ? (
        <Timeline
          className="teacher-profile-experience__timeline"
          items={experiences.map((experience) => ({
            color: "var(--app-primary)",
            children: (
              <div className="teacher-profile-experience__item">
                <strong className="teacher-profile-experience__role">
                  {experience.title}
                </strong>

                <span className="teacher-profile-experience__organization">
                  {experience.organization}
                </span>

                <span className="teacher-profile-experience__period">
                  {experience.period}
                </span>

                <p className="teacher-profile-experience__description">
                  {experience.description}
                </p>
              </div>
            ),
          }))}
        />
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={dictionary.teacher.profile.noExperience}
        />
      )}
    </Card>
  );
}

export default TeacherProfileExperience;
