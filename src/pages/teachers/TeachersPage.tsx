
import { useMemo, useState } from "react";
import { Empty } from "antd";
import { useNavigate } from "react-router-dom";

import TeacherListCard from "@/components/common/TeacherCards/TeacherListCard/TeacherListCard";

import TeachersPageHeader from "./components/TeachersPageHeader/TeachersPageHeader";
import TeachersSearchBar from "./components/TeachersSearchBar/TeachersSearchBar";
import TeachersSort from "./components/TeachersSort/TeachersSort";
import TeachersResultsInfo from "./components/TeachersResultsInfo/TeachersResultsInfo";
import TeachersFilterDrawer from "./components/TeachersFilterDrawer/TeachersFilterDrawer";

import { teachersData } from "./teachers.data";
import type { TeachersFilters, TeachersSortValue } from "./teachers.types";

import { dictionary } from "@/dictionaries";

import "./TeachersPage.css";

const initialFilters: TeachersFilters = {
  teachingMode: "all",
  city: "",
  priceRange: [0, 500000],
};

function TeachersPage() {
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");
  const [sortValue, setSortValue] =
    useState<TeachersSortValue>("relevant");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<TeachersFilters>(initialFilters);

  const filteredTeachers = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase();

    const result = teachersData.filter((teacher) => {
      const matchesSearch =
        !normalizedSearch ||
        // teacher.name.toLowerCase().includes(normalizedSearch) ||
        teacher.skill.toLowerCase().includes(normalizedSearch);

      const matchesCity =
        !filters.city.trim() ||
        teacher.city?.toLowerCase().includes(filters.city.trim().toLowerCase());

      const mode = String(teacher.teachingMode).toLowerCase();

      const matchesTeachingMode =
        filters.teachingMode === "all" ||
        (filters.teachingMode === "online" && mode.includes("online")) ||
        (filters.teachingMode === "inPerson" &&
          (mode.includes("inperson") ||
            mode.includes("in-person") ||
            mode.includes("حضوری")));

      const teacherPrice = teacher.price ?? 0;

      const matchesPrice =
        teacherPrice >= filters.priceRange[0] &&
        teacherPrice <= filters.priceRange[1];

      return (
        matchesSearch &&
        matchesCity &&
        matchesTeachingMode &&
        matchesPrice
      );
    });

    if (sortValue === "rating") {
      return [...result].sort(
        (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
      );
    }

    if (sortValue === "newest") {
      return [...result].reverse();
    }

    return result;
  }, [searchValue, filters, sortValue]);

  const handleApplyFilters = (newFilters: TeachersFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="teachers-page">
      <TeachersPageHeader onBack={() => navigate(-1)} />

      <div className="teachers-page__content">
        <TeachersSearchBar
          value={searchValue}
          onChange={setSearchValue}
          onFilterClick={() => setIsFilterOpen(true)}
        />

        <TeachersSort
          value={sortValue}
          onChange={setSortValue}
        />

        <TeachersResultsInfo count={filteredTeachers.length} />

        <div className="teachers-page__list">
          {filteredTeachers.length > 0 ? (
            filteredTeachers.map((teacher) => (
              <TeacherListCard
                key={teacher.id}
                teacher={teacher}
                isFavorite={false}
              />
            ))
          ) : (
            <Empty
              className="teachers-page__empty"
              description={dictionary.teachers.empty.description}
            />
          )}
        </div>
      </div>

      <TeachersFilterDrawer
        open={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
      />
    </div>
  );
}

export default TeachersPage;
