
import { useState } from "react";
import { Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { useNavigate, useSearchParams } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import { useTeacherSearch } from "./hooks/useTeacherSearch";

import SearchHeader from "./components/SearchHeader/SearchHeader";
import SearchInput from "./components/SearchInput/SearchInput";
import SearchFilters from "./components/SearchFilters/SearchFilters";
import SearchFilterDrawer from "./components/SearchFilterDrawer/SearchFilterDrawer";
import SearchSort from "./components/SearchSort/SearchSort";
import SearchResults from "./components/SearchResults/SearchResults";

import "./SearchPage.css";

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialQuery = searchParams.get("q") ?? "";

  const {
    filters,
    results,
    totalResults,
    updateFilters,
    resetFilters,
  } = useTeacherSearch(initialQuery);

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const handleViewProfile = (teacherId: string) => {
    navigate(
      ROUTES.TEACHER_PROFILE.replace(
        ":id",
        encodeURIComponent(teacherId),
      ),
    );
  };

  return (
    <main className="search-page">
      <SearchHeader totalResults={totalResults} />

      <SearchInput
        value={filters.query}
        onChange={(value) => updateFilters({ query: value })}
      />

      <SearchFilters
        filters={filters}
        onChange={updateFilters}
      />

      <div className="search-page__toolbar">
        <Button
          icon={<FilterOutlined />}
          onClick={() => setIsFilterDrawerOpen(true)}
        >
          {dictionary.search.filterButton}
        </Button>

        <SearchSort
          value={filters.sortBy}
          onChange={(value) => updateFilters({ sortBy: value })}
        />
      </div>

      <SearchResults
        teachers={results}
        onViewProfile={handleViewProfile}
      />

      <SearchFilterDrawer
        open={isFilterDrawerOpen}
        filters={filters}
        onClose={() => setIsFilterDrawerOpen(false)}
        onChange={updateFilters}
        onReset={resetFilters}
      />
    </main>
  );
};

export default SearchPage;
