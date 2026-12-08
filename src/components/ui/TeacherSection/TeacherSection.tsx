
import { Typography } from "antd";
import { LeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import TeacherCard from "@/components/ui/TeacherCard/TeacherCard";
import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";

import "./TeacherSection.css";

const { Title, Text } = Typography;

interface TeacherSectionProps {
  title: string;
  description?: string;
  teachers: TeacherCardData[];

  viewAllLabel?: string;
  viewAllPath?: string;

  badgeLabel?: string;

  onTeacherClick?: (teacherId: string) => void;
  onViewAll?: () => void;

  showViewAll?: boolean;
}

function TeacherSection({
  title,
  description,
  teachers,
  viewAllLabel = "مشاهده همه",
  viewAllPath,
  badgeLabel,
  onTeacherClick,
  onViewAll,
  showViewAll = true,
}: TeacherSectionProps) {
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
      return;
    }

    if (viewAllPath) {
      navigate(viewAllPath);
    }
  };

  return (
    <section className="teacher-section" dir="rtl">
      <div className="teacher-section__header">
        <div className="teacher-section__heading">
          <Title level={4} className="teacher-section__title">
            {title}
          </Title>

          {description && (
            <Text className="teacher-section__description">
              {description}
            </Text>
          )}
        </div>

        {showViewAll && (
          <button
            type="button"
            className="teacher-section__view-all"
            onClick={handleViewAll}
            disabled={!onViewAll && !viewAllPath}
          >
            <span>{viewAllLabel}</span>
            <LeftOutlined />
          </button>
        )}
      </div>

      {teachers.length > 0 ? (
        <div className="teacher-section__list">
          {teachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              teacher={teacher}
              badgeLabel={badgeLabel}
              onClick={onTeacherClick}
            />
          ))}
        </div>
      ) : (
        <div className="teacher-section__empty">
          مدرسی برای نمایش وجود ندارد.
        </div>
      )}
    </section>
  );
}

export default TeacherSection;
