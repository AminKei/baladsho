
import { dictionary } from "@/dictionaries";
import EmptyState from "@/components/common/EmptyState/EmptyState";

import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";
import type { SearchTeacher } from "../../search.types";

import "./SearchResults.css";
import TeacherListCard from "@/components/common/TeacherCards/TeacherListCard/TeacherListCard";

interface SearchResultsProps {
  teachers: SearchTeacher[];
  onViewProfile: (teacherId: string) => void;
}

const SearchResults = ({
  teachers,
  onViewProfile,
}: SearchResultsProps) => {
  if (teachers.length === 0) {
    return (
      <div className="search-results__empty">
        <EmptyState
          title={dictionary.search.emptyTitle}
          description={dictionary.search.emptyDescription}
        />
      </div>
    );
  }

  return (
    <div className="search-results">
      {teachers.map((teacher) => {
        const cardTeacher = {
          ...teacher,
          skill: teacher.skillTitle,
        } as TeacherCardData;

        return (
          <TeacherListCard
            key={teacher.id}
            teacher={cardTeacher}
            onClick={onViewProfile}
          />
        );
      })}
    </div>
  );
};

export default SearchResults;
