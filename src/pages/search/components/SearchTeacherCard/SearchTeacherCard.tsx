
import { useState } from "react";
import {
  Avatar,
  Button,
  Tag,
  Typography,
} from "antd";

import {
  CheckCircleFilled,
  ClockCircleOutlined,
  EnvironmentOutlined,
  EyeOutlined,
  HeartFilled,
  HeartOutlined,
  StarFilled,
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
  const [isFavorite, setIsFavorite] = useState(false);

  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  const teachingModeLabel =
    teacher.teachingMode === "both"
      ? search.onlineAndInPerson
      : teacher.teachingMode === "online"
        ? search.online
        : search.inPerson;

  return (
    <article
      className="search-teacher-card"
      onClick={() => onViewProfile(teacher.id)}
    >
      <div className="search-teacher-card__main">
        <Button
          type="text"
          className={`search-teacher-card__favorite ${
            isFavorite ? "is-favorite" : ""
          }`}
          icon={
            isFavorite ? <HeartFilled /> : <HeartOutlined />
          }
          onClick={(event) => {
            event.stopPropagation();
            setIsFavorite((previous) => !previous);
          }}
          aria-label={search.viewProfile}
        />

        <div className="search-teacher-card__identity">
          <div className="search-teacher-card__name">
            <Typography.Text strong>
              {fullName}
            </Typography.Text>

            {teacher.isVerified && (
              <CheckCircleFilled className="search-teacher-card__verified" />
            )}
          </div>

          <Typography.Text className="search-teacher-card__skill">
            {teacher.skillTitle}
          </Typography.Text>

          {teacher.introduction && (
            <Typography.Paragraph
              className="search-teacher-card__introduction"
              ellipsis={{ rows: 1 }}
            >
              {teacher.introduction}
            </Typography.Paragraph>
          )}

          <div className="search-teacher-card__meta">
            <span className="search-teacher-card__rating">
              <StarFilled />
              <strong>{teacher.rating.toFixed(1)}</strong>
              <small>({teacher.reviewsCount})</small>
            </span>

            {teacher.city && (
              <span>
                <EnvironmentOutlined />
                {teacher.city}
              </span>
            )}

            <span>
              <EyeOutlined />
              {teachingModeLabel}
            </span>

            {teacher.experienceYears !== undefined && (
              <span>
                <ClockCircleOutlined />
                {teacher.experienceYears} {search.experience}
              </span>
            )}
          </div>
        </div>

        <Avatar
          className="search-teacher-card__avatar"
          size={64}
          src={teacher.avatar}
          icon={<UserOutlined />}
        />
      </div>

      <div className="search-teacher-card__footer">
        <div className="search-teacher-card__price">
          <span>{search.viewProfile}</span>
          <strong>
            {teacher.pricePerSession != null
              ? `${teacher.pricePerSession.toLocaleString("fa-IR")} ${dictionary.common.currency}`
              : "—"}
        </strong>
        </div>

        <div className="search-teacher-card__badges">
          {teacher.experienceYears !== undefined && (
            <Tag icon={<ClockCircleOutlined />}>
              {teacher.experienceYears} {search.experience}
            </Tag>
          )}

          <Tag color="gold">{teachingModeLabel}</Tag>
        </div>
      </div>
    </article>
  );
};

export default SearchTeacherCard;
