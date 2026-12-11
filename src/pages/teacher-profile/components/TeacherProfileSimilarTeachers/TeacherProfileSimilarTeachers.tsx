
import { Avatar, Card, Rate, Tag, Typography } from "antd";
import { UserOutlined, CheckCircleFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import type { TeacherPublicProfile } from "@/features/teachers/types/teacher-public-profile.types";
import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import "./TeacherProfileSimilarTeachers.css";

const { Text } = Typography;

interface TeacherProfileSimilarTeachersProps {
  teachers: TeacherPublicProfile[];
  currentTeacherId: string;
}

function TeacherProfileSimilarTeachers({
  teachers,
  currentTeacherId,
}: TeacherProfileSimilarTeachersProps) {
  const navigate = useNavigate();

  const similarTeachers = teachers.filter(
    (teacher) =>
      teacher.id !== currentTeacherId &&
      teacher.status === "approved" &&
      teacher.isVerified,
  );

  const handleTeacherClick = (teacherId: string) => {
    navigate(ROUTES.TEACHER_PROFILE.replace(":id", teacherId));
  };

  if (similarTeachers.length === 0) {
    return null;
  }

  return (
    <section className="teacher-profile-similar">
      <div className="teacher-profile-similar__header">
        <div>
          <Text className="teacher-profile-similar__title">
            {dictionary.teacher.profile.similarTeachers}
          </Text>
          <Text className="teacher-profile-similar__subtitle">
            {dictionary.teacher.profile.similarTeachersDescription}
          </Text>
        </div>
      </div>

      <div className="teacher-profile-similar__slider">
        <div className="teacher-profile-similar__track">
          {similarTeachers.map((teacher) => (
            <Card
              key={teacher.id}
              bordered={false}
              className="teacher-profile-similar__card"
              hoverable
              onClick={() => handleTeacherClick(teacher.id)}
            >
              <div className="teacher-profile-similar__top">
                <Avatar
                  size={52}
                  src={teacher.avatar}
                  icon={!teacher.avatar && <UserOutlined />}
                />

                <div className="teacher-profile-similar__identity">
                  <div className="teacher-profile-similar__name">
                    <Text strong>
                      {teacher.firstName} {teacher.lastName}
                    </Text>

                    <CheckCircleFilled className="teacher-profile-similar__verified" />
                  </div>

                  <Text className="teacher-profile-similar__skill">
                    {teacher.skillTitle}
                  </Text>
                </div>
              </div>

              <div className="teacher-profile-similar__rating">
                <Rate disabled allowHalf value={teacher.rating} />
                <Text>{teacher.rating.toLocaleString("fa-IR")}</Text>
                <Text className="teacher-profile-similar__reviews">
                  ({teacher.reviewsCount.toLocaleString("fa-IR")})
                </Text>
              </div>

              <div className="teacher-profile-similar__footer">
                <Tag>
                  {teacher.experienceYears.toLocaleString("fa-IR")}{" "}
                  {dictionary.teacher.profile.experienceUnit}
                </Tag>

                {teacher.city && (
                  <Text className="teacher-profile-similar__city">
                    {teacher.city}
                  </Text>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeacherProfileSimilarTeachers;
