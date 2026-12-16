import { useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, Card, Flex, Tag, Typography } from "antd";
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

const { Text } = Typography;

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

  const handleFavoriteClick = (event: MouseEvent<HTMLElement>) => {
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

    navigate(ROUTES.TEACHER_PROFILE.replace(":id", teacher.id));
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target === event.currentTarget
    ) {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <Card
      className="teacher-list-card"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${dictionary.teacher.profile.pageTitle} ${fullName}`}
      dir="rtl"
    >
      <Flex className="teacher-list-card__main" align="center" gap={10}>
        <Avatar
          className="teacher-list-card__avatar"
          size={60}
          src={teacher.avatar}
          icon={<UserOutlined />}
        />

        <Flex className="teacher-list-card__content" vertical gap={4}>
          <Flex className="teacher-list-card__identity" align="center" gap={5}>
            <Text className="teacher-list-card__name" strong>
              {fullName}
            </Text>

            {teacher.isVerified && (
              <CheckCircleFilled className="teacher-list-card__verified" />
            )}
          </Flex>

          <Text className="teacher-list-card__skill">{teacher.skill}</Text>

          {teacher.introduction && (
            <Text className="teacher-list-card__description">
              {teacher.introduction}
            </Text>
          )}

          <Flex
            className="teacher-list-card__meta"
            align="center"
            wrap="wrap"
            gap={8}
          >
            <Flex className="teacher-list-card__rating" align="center" gap={4}>
              <StarFilled />
              <Text strong>
                {teacher.rating?.toLocaleString("fa-IR", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }) ?? "—"}
              </Text>
              <Text>
                ({teacher.reviewsCount?.toLocaleString("fa-IR") ?? "۰"})
              </Text>
            </Flex>

            {teacher.city && (
              <Flex className="teacher-list-card__city" align="center" gap={4}>
                <EnvironmentOutlined />
                <Text>{teacher.city}</Text>
              </Flex>
            )}

            <Text className="teacher-list-card__mode">{teachingModeLabel}</Text>
          </Flex>
        </Flex>

        <Button
          className={`teacher-list-card__favorite ${
            favorite ? "is-active" : ""
          }`}
          type="default"
          icon={favorite ? <HeartOutlined color="green" /> : <HeartFilled color="green" />}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? dictionary.home.favoriteRemove
              : dictionary.home.favoriteAdd
          }
        />
      </Flex>

      <Flex
        className="teacher-list-card__footer"
        align="center"
        justify="space-between"
        wrap="wrap"
        gap={8}
      >
        <Flex className="teacher-list-card__price" align="center" gap={4}>
          {teacher.pricePerSession != null ? (
            <>
              <Text strong>
                {teacher.pricePerSession.toLocaleString("fa-IR")}
              </Text>
              <Text>{dictionary.home.pricePerSessionLabel}</Text>
            </>
          ) : (
            <Text>{dictionary.home.priceUnavailable}</Text>
          )}

          <LeftOutlined className="teacher-list-card__arrow" />
        </Flex>

        <Flex
          className="teacher-list-card__badges"
          align="center"
          wrap="wrap"
          gap={5}
        >
          {teacher.experienceYears != null && (
            <Tag className="teacher-list-card__badge teacher-list-card__experience">
              <ClockCircleOutlined />
              {teacher.experienceYears.toLocaleString("fa-IR")}{" "}
              {dictionary.home.topTeachers.experience}
            </Tag>
          )}
          {teacher.isPopular && (
            <Tag className="teacher-list-card__badge teacher-list-card__popular">
              <FireFilled />
              {dictionary.home.popularTeacher}
            </Tag>
          )}
        </Flex>
      </Flex>
    </Card>
  );
}

export default TeacherListCard;
