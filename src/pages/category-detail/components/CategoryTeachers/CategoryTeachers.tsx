
import { Avatar, Button, Card, Rate, Tag, Typography, Empty } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { dictionary } from "@/dictionaries";
import "./CategoryTeachers.css";
import type { CategoryTeacher } from "../../ategory-teachers.data";

const { Text, Title } = Typography;

interface CategoryTeachersProps {
  teachers: CategoryTeacher[];
  onTeacherClick: (teacherId: string) => void;
}

function CategoryTeachers({
  teachers,
  onTeacherClick,
}: CategoryTeachersProps) {
  if (teachers.length === 0) {
    return (
      <Empty description={dictionary.categories.noTeachers} />
    );
  }

  return (
    <section className="category-teachers">
      <div className="category-teachers__header">
        <Title level={5}>
          {dictionary.categories.relatedTeachers}
        </Title>

        <Text type="secondary">
          {teachers.length.toLocaleString("fa-IR")}
        </Text>
      </div>

      <div className="category-teachers__list">
        {teachers.map((teacher) => (
          <Card key={teacher.id} className="category-teachers__card">
            <div className="category-teachers__top">
              <Avatar
                size={52}
                src={teacher.avatar}
                icon={<UserOutlined />}
              />

              <div className="category-teachers__identity">
                <Text strong>
                  {teacher.firstName} {teacher.lastName}
                </Text>

                <Text type="secondary">
                  {teacher.skillTitle}
                </Text>

                <div className="category-teachers__rating">
                  <Rate
                    disabled
                    allowHalf
                    value={teacher.rating}
                    count={5}
                  />
                  <Text type="secondary">
                    {teacher.rating.toLocaleString("fa-IR")}
                    {" · "}
                    {teacher.reviewsCount.toLocaleString("fa-IR")}
                  </Text>
                </div>
              </div>
            </div>

            <div className="category-teachers__details">
              <Tag color="green">
                {teacher.teachingMode === "both"
                  ? dictionary.categories.onlineAndInPerson
                  : teacher.teachingMode === "online"
                    ? dictionary.categories.onlineTeachers
                    : dictionary.categories.inPersonTeachers}
              </Tag>

              <Text type="secondary">
                {teacher.experienceYears?.toLocaleString("fa-IR")}{" "}
                {dictionary.home.topTeachers.experience}
              </Text>

              {teacher.city && (
                <Text type="secondary">{teacher.city}</Text>
              )}
            </div>

            <Button
              block
              type="primary"
              onClick={() => onTeacherClick(teacher.id)}
            >
              {dictionary.home.topTeachers.viewProfile}
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default CategoryTeachers;
