
import type { MouseEvent, KeyboardEvent } from "react";

import {
  Avatar,
  Button,
  Card,
  Flex,
  Tooltip,
  Typography,
} from "antd";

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
import useFavoritesStore from "@/features/favorites/store/favorites.store";
import { dictionary } from "@/dictionaries";

import "./TeacherCard.css";

const { Text } = Typography;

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
  const storeFavorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  );

  const isFavoriteInStore = storeFavorites.some(
    (item) => item.id === teacher.id,
  );

  const favorite = onFavoriteToggle
    ? isFavorite
    : isFavoriteInStore;

  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  const rating = teacher.rating ?? 0;
  const reviewsCount = teacher.reviewsCount ?? 0;

  const handleFavoriteClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();

    const nextValue = !favorite;

    if (onFavoriteToggle) {
      onFavoriteToggle(teacher.id, nextValue);
      return;
    }

    toggleFavorite({
      id: teacher.id,
      firstName: teacher.firstName,
      lastName: teacher.lastName,
      avatar: teacher.avatar,
      specialty: teacher.skill,
      rating: teacher.rating,
      reviewCount: teacher.reviewsCount,
      city: teacher.city,
      experience: teacher.experienceYears,
      price: teacher.pricePerSession,
      teachingMode: teacher.teachingMode,
      savedAt: new Date().toISOString(),
    });
  };

  const handleCardClick = () => {
    onClick?.(teacher.id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <Card
      className="teacher-card"
      hoverable={Boolean(onClick)}
      onClick={onClick ? handleCardClick : undefined}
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
      <Flex
        className="teacher-card__header"
        align="start"
        justify="between"
        gap={5}
      >
        <Flex className="teacher-card__identity" align="center" gap={7}>
          <Avatar
            className="teacher-card__avatar"
            size={46}
            src={teacher.avatar}
            icon={<UserOutlined />}
          />

          <Flex
            className="teacher-card__name-wrapper"
            vertical
            gap={4}
          >
            <Flex
              className="teacher-card__name-row"
              align="center"
              gap={4}
            >
              <Text className="teacher-card__name" strong>
                {fullName}
              </Text>

              {teacher.isVerified && (
                <Tooltip
                  title={dictionary.home.topTeachers.verifiedTeacher}
                >
                  <CheckCircleFilled className="teacher-card__verified" />
                </Tooltip>
              )}
            </Flex>

            <Text className="teacher-card__skill">
              {teacher.skill}
            </Text>

            {badgeLabel && (
              <Text className="teacher-card__badge">
                {badgeLabel}
              </Text>
            )}
          </Flex>
        </Flex>

        <Button
          className={`teacher-card__favorite ${
            favorite ? "teacher-card__favorite--active" : ""
          }`}
          type="default"
          icon={favorite ? <HeartFilled /> : <HeartOutlined />}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? dictionary.home.topTeachers.removeFavorite
              : dictionary.home.topTeachers.addFavorite
          }
        />
      </Flex>

      <Text className="teacher-card__description">
        {teacher.introduction || teacher.skill}
      </Text>

      <Flex
        className="teacher-card__meta"
        align="center"
        justify="between"
        gap={5}
      >
        <Flex className="teacher-card__rating" align="center" gap={3}>
          <StarFilled />
          <Text strong>{rating.toFixed(1)}</Text>
          <Text>
            ({reviewsCount.toLocaleString("fa-IR")})
          </Text>
        </Flex>

        {teacher.city && (
          <Flex className="teacher-card__city" align="center" gap={3}>
            <EnvironmentOutlined />
            <Text>{teacher.city}</Text>
          </Flex>
        )}
      </Flex>

      <Flex
        className="teacher-card__footer"
        align="center"
        justify="between"
      >
        {teacher.pricePerSession != null ? (
          <Flex className="teacher-card__price" align="baseline" gap={3}>
            <Text strong>
              {teacher.pricePerSession.toLocaleString("fa-IR")}
            </Text>
            <Text>{dictionary.home.topTeachers.priceUnit}</Text>
          </Flex>
        ) : (
          <Text className="teacher-card__price-unavailable">
            {dictionary.home.priceUnavailable}
          </Text>
        )}

        <LeftOutlined className="teacher-card__arrow" />
      </Flex>
    </Card>
  );
}

export default TeacherCard;
