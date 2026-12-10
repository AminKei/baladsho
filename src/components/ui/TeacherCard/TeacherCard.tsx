
import { useState } from "react";
import type { MouseEvent, KeyboardEvent } from "react";

import { Avatar, Tooltip } from "antd";

import {
  HeartFilled,
  HeartOutlined,
  StarFilled,
  EnvironmentOutlined,
  CheckCircleFilled,
  UserOutlined,
  LeftOutlined,
} from "@ant-design/icons";

import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";
import { dictionary } from "@/dictionaries";

import "./TeacherCard.css";

interface TeacherCardProps {
  teacher: TeacherCardData;
  onClick?: (teacherId: string) => void;
  onFavoriteToggle?: (teacherId: string, isFavorite: boolean) => void;
  isFavorite?: boolean;
  badgeLabel?: string;
}

function TeacherCard({
  teacher,
  onClick,
  onFavoriteToggle,
  isFavorite = false,
  badgeLabel,
}: TeacherCardProps) {
  const [internalFavorite, setInternalFavorite] = useState(isFavorite);

  const favorite = onFavoriteToggle
    ? isFavorite
    : internalFavorite;

  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  const rating = teacher.rating ?? 0;
  const reviewsCount = teacher.reviewsCount ?? 0;

  const handleFavoriteClick = (
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();

    const nextValue = !favorite;

    if (onFavoriteToggle) {
      onFavoriteToggle(teacher.id, nextValue);
    } else {
      setInternalFavorite(nextValue);
    }
  };

  const handleCardClick = () => {
    onClick?.(teacher.id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      className="teacher-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={
        onClick
          ? `${dictionary.home.topTeachers.viewProfile} ${fullName}`
          : undefined
      }
      dir="rtl"
    >
      <div className="teacher-card__header">
        <div className="teacher-card__identity">
          <Avatar
            className="teacher-card__avatar"
            size={46}
            src={teacher.avatar}
            icon={<UserOutlined />}
          />

          <div className="teacher-card__name-wrapper">
            <div className="teacher-card__name-row">
              <span className="teacher-card__name">
                {fullName}
              </span>

              {teacher.isVerified && (
                <Tooltip title={dictionary.home.topTeachers.verifiedTeacher}>
                  <CheckCircleFilled className="teacher-card__verified" />
                </Tooltip>
              )}
            </div>

            <span className="teacher-card__skill">
              {teacher.skill}
            </span>

            {badgeLabel && (
              <span className="teacher-card__badge">
                {badgeLabel}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`teacher-card__favorite ${
            favorite ? "teacher-card__favorite--active" : ""
          }`}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? dictionary.home.topTeachers.removeFavorite
              : dictionary.home.topTeachers.addFavorite
          }
        >
          {favorite ? <HeartFilled /> : <HeartOutlined />}
        </button>
      </div>

      <p className="teacher-card__description">
        {teacher.introduction || teacher.skill}
      </p>

      <div className="teacher-card__meta">
        <div className="teacher-card__rating">
          <StarFilled />
          <strong>{rating.toFixed(1)}</strong>
          <span>({reviewsCount.toLocaleString("fa-IR")})</span>
        </div>

        {teacher.city && (
          <div className="teacher-card__city">
            <EnvironmentOutlined />
            <span>{teacher.city}</span>
          </div>
        )}
      </div>

      <div className="teacher-card__footer">
        {teacher.pricePerSession != null ? (
          <div className="teacher-card__price">
            <strong>
              {teacher.pricePerSession.toLocaleString("fa-IR")}
            </strong>
            <span>
              {dictionary.home.topTeachers.priceUnit}
            </span>
          </div>
        ) : (
          <span className="teacher-card__price-unavailable">
            {dictionary.home.priceUnavailable}
          </span>
        )}

        <LeftOutlined className="teacher-card__arrow" />
      </div>
    </article>
  );
}

export default TeacherCard;
