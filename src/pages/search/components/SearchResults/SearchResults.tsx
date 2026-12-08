
import { Empty } from "antd";

import { dictionary } from "@/dictionaries";
import EmptyState from "@/components/common/EmptyState/EmptyState";

import type { SearchTeacher } from "../../search.types";

import SearchTeacherCard from "../SearchTeacherCard/SearchTeacherCard";

import "./SearchResults.css";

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
      {teachers.map((teacher) => (
        <SearchTeacherCard
          key={teacher.id}
          teacher={teacher}
          onViewProfile={onViewProfile}
        />
      ))}
    </div>
  );
};

export default SearchResults;
