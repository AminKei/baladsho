
import {
  Avatar,
  Button,
  Rate,
  Tag,
  Typography,
} from "antd";

import {
  CheckCircleFilled,
  EnvironmentOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";
import type { SearchTeacher } from "../../search.types";

import "./SearchTeacherCard.css";

interface SearchTeacherCardProps {
  teacher: SearchTeacher;
  onViewProfile: (teacherId: string) => void;
}

const SearchTeacherCard = ({
  teacher,
  onViewProfile,
}: SearchTeacherCardProps) => {
  const { search } = dictionary;

  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  const teachingModeLabel =
    teacher.teachingMode === "both"
      ? search.onlineAndInPerson
      : teacher.teachingMode === "online"
        ? search.online
        : search.inPerson;

  return (
    <article className="search-teacher-card">
      <div className="search-teacher-card__header">
        <Avatar
          size={60}
          src={teacher.avatar}
          icon={<UserOutlined />}
        />

        <div className="search-teacher-card__identity">
          <div className="search-teacher-card__name">
            <Typography.Text strong>{fullName}</Typography.Text>

            {teacher.isVerified && (
              <CheckCircleFilled className="search-teacher-card__verified" />
            )}
          </div>

          <Typography.Text type="secondary">
            {teacher.skillTitle}
          </Typography.Text>
        </div>
      </div>

      {teacher.introduction && (
        <Typography.Paragraph
          className="search-teacher-card__introduction"
          ellipsis={{ rows: 2 }}
        >
          {teacher.introduction}
        </Typography.Paragraph>
      )}

      <div className="search-teacher-card__rating">
        <Rate disabled allowHalf value={teacher.rating} />

        <Typography.Text strong>
          {teacher.rating.toFixed(1)}
        </Typography.Text>

        <Typography.Text type="secondary">
          ({teacher.reviewsCount} {search.reviews})
        </Typography.Text>
      </div>

      <div className="search-teacher-card__details">
        {teacher.experienceYears !== undefined && (
          <Tag>
            {teacher.experienceYears} {search.experience}
          </Tag>
        )}

        <Tag color="cyan">{teachingModeLabel}</Tag>

        {teacher.city && (
          <Tag icon={<EnvironmentOutlined />}>
            {teacher.city}
          </Tag>
        )}
      </div>

      <div className="search-teacher-card__footer">
        <Button
          type="primary"
          block
          onClick={() => onViewProfile(teacher.id)}
        >
          {search.viewProfile}
        </Button>
      </div>
    </article>
  );
};

export default SearchTeacherCard;
