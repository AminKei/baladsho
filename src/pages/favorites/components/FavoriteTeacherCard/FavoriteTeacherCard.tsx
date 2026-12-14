
import type { FavoriteTeacher } from "@/features/favorites/types/favorite-teacher.types";
import TeacherListCard from "@/components/common/TeacherCards/TeacherListCard/TeacherListCard";


interface FavoriteTeacherCardProps {
  teacher: FavoriteTeacher;
  onClick?: (teacherId: string) => void;
  onRemove: (teacherId: string) => void;
}

function FavoriteTeacherCard({
  teacher,
  onClick,
  onRemove,
}: FavoriteTeacherCardProps) {
  const teacherData = {
    id: teacher.id,
    firstName: teacher.firstName,
    lastName: teacher.lastName,
    avatar: teacher.avatar,
    skill: teacher.specialty,
    rating: teacher.rating,
    reviewsCount: teacher.reviewCount,
    city: teacher.city,
    experienceYears: teacher.experience,
    pricePerSession: teacher.price,
    teachingMode: teacher.teachingMode,
  };

  const handleFavoriteToggle = (
    teacherId: string,
    isFavorite: boolean,
  ) => {
    if (!isFavorite) {
      onRemove(teacherId);
    }
  };

  return (
    <TeacherListCard
      teacher={teacherData}
      onClick={onClick}
      onFavoriteToggle={handleFavoriteToggle}
      isFavorite
    />
  );
}

export default FavoriteTeacherCard;
