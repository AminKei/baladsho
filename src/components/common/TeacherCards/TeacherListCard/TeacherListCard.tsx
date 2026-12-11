
import { useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar } from "antd";
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  EnvironmentOutlined,
  FireFilled,
  HeartFilled,
  HeartOutlined,
  LeftOutlined,
  StarFilled,
  UserOutlined,
} from "@ant-design/icons";

import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";
import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import "./TeacherListCard.css";

interface TeacherListCardProps {
  teacher: TeacherCardData;
  onClick?: (teacherId: string) => void;
  onFavoriteToggle?: (teacherId: string, isFavorite: boolean) => void;
  isFavorite?: boolean;
}

function TeacherListCard({
  teacher,
  onClick,
  onFavoriteToggle,
  isFavorite = false,
}: TeacherListCardProps) {
  const navigate = useNavigate();

  const [internalFavorite, setInternalFavorite] = useState(isFavorite);

  const favorite = onFavoriteToggle ? isFavorite : internalFavorite;
  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  const teachingModeLabel = {
    online: dictionary.home.topTeachers.online,
    "in-person": dictionary.home.topTeachers.inPerson,
    both: dictionary.categories.onlineAndInPerson,
  }[teacher.teachingMode];

  const handleFavoriteClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    const nextValue = !favorite;

    if (onFavoriteToggle) {
      onFavoriteToggle(teacher.id, nextValue);
    } else {
      setInternalFavorite(nextValue);
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(teacher.id);
      return;
    }

    navigate(
      ROUTES.TEACHER_PROFILE.replace(":id", teacher.id)
    );
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target === event.currentTarget
    ) {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      className="teacher-list-card"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${dictionary.teacher.profile.pageTitle} ${fullName}`}
      dir="rtl"
    >
      <div className="teacher-list-card__main">
        <Avatar
          className="teacher-list-card__avatar"
          size={66}
          src={teacher.avatar}
          icon={<UserOutlined />}
        />

        <div className="teacher-list-card__content">
          <div className="teacher-list-card__identity">
            <h3 className="teacher-list-card__name">{fullName}</h3>

            {teacher.isVerified && (
              <CheckCircleFilled className="teacher-list-card__verified" />
            )}
          </div>

          <span className="teacher-list-card__skill">
            {teacher.skill}
          </span>

          {teacher.introduction && (
            <p className="teacher-list-card__description">
              {teacher.introduction}
            </p>
          )}

          <div className="teacher-list-card__meta">
            <div className="teacher-list-card__rating">
              <StarFilled />
              <strong>
                {teacher.rating?.toLocaleString("fa-IR", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }) ?? "—"}
              </strong>
              <span>
                ({teacher.reviewsCount?.toLocaleString("fa-IR") ?? "۰"})
              </span>
            </div>

            {teacher.city && (
              <div className="teacher-list-card__city">
                <EnvironmentOutlined />
                <span>{teacher.city}</span>
              </div>
            )}

            <span className="teacher-list-card__mode">
              {teachingModeLabel}
            </span>
          </div>
        </div>

        <button
          type="button"
          className={`teacher-list-card__favorite ${
            favorite ? "is-active" : ""
          }`}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? dictionary.home.favoriteRemove
              : dictionary.home.favoriteAdd
          }
        >
          {favorite ? <HeartFilled /> : <HeartOutlined />}
        </button>
      </div>

      <div className="teacher-list-card__footer">
        <div className="teacher-list-card__price">
          {teacher.pricePerSession != null ? (
            <>
              <strong>
                {teacher.pricePerSession.toLocaleString("fa-IR")}
              </strong>
              <span>{dictionary.home.pricePerSessionLabel}</span>
            </>
          ) : (
            <span>{dictionary.home.priceUnavailable}</span>
          )}

          <LeftOutlined className="teacher-list-card__arrow" />
        </div>

        <div className="teacher-list-card__badges">
          {teacher.experienceYears != null && (
            <span className="teacher-list-card__badge teacher-list-card__experience">
              <ClockCircleOutlined />
              {teacher.experienceYears.toLocaleString("fa-IR")}{" "}
              {dictionary.home.topTeachers.experience}
            </span>
          )}

          {teacher.isPopular && (
            <span className="teacher-list-card__badge teacher-list-card__popular">
              <FireFilled />
              {dictionary.home.popularTeacher}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default TeacherListCard;
