
import { Segmented } from "antd";
import type { TeacherModeFilter } from "@/features/teachers/types/teacher.types";
import { dictionary } from "@/dictionaries";
import "./CategoryFilters.css";

interface CategoryFiltersProps {
  value: TeacherModeFilter;
  onChange: (value: TeacherModeFilter) => void;
}

function CategoryFilters({
  value,
  onChange,
}: CategoryFiltersProps) {
  return (
    <div className="category-filters">
      <Segmented
        block
        value={value}
        onChange={(nextValue) =>
          onChange(nextValue as TeacherModeFilter)
        }
        options={[
          {
            label: dictionary.categories.allTeachers,
            value: "all",
          },
          {
            label: dictionary.categories.onlineTeachers,
            value: "online",
          },
          {
            label: dictionary.categories.inPersonTeachers,
            value: "in-person",
          },
        ]}
      />
    </div>
  );
}

export default CategoryFilters;
