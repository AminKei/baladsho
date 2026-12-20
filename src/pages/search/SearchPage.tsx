import { useState } from "react";
import { Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { useNavigate, useSearchParams } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import { useTeacherSearch } from "./hooks/useTeacherSearch";

import SearchInput from "./components/SearchInput/SearchInput";
import SearchFilterDrawer from "./components/SearchFilterDrawer/SearchFilterDrawer";
import SearchSort from "./components/SearchSort/SearchSort";
import SearchResults from "./components/SearchResults/SearchResults";

import "./SearchPage.css";
import SectionNavigationHeader from "@/components/common/SectionNavigationHeader/SectionNavigationHeader";
import search from "@/dictionaries/fa/search";

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialQuery = searchParams.get("q") ?? "";

  const { filters, results, totalResults, updateFilters, resetFilters } =
    useTeacherSearch(initialQuery);

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const handleViewProfile = (teacherId: string) => {
    navigate(
      ROUTES.TEACHER_PROFILE.replace(":id", encodeURIComponent(teacherId)),
    );
  };

  return (
    <main className="search-page">
      <SectionNavigationHeader
        title={search.title}
        description={search.description}
      />
      <div className="search-page__search-row">
        <SearchInput
          value={filters.query}
          onChange={(value) => updateFilters({ query: value })}
        />

        <Button
          className="search-page__filter-button"
          icon={<FilterOutlined />}
          onClick={() => setIsFilterDrawerOpen(true)}
          aria-label={dictionary.search.filterButton}
        />
      </div>
      <div className="search-page__toolbar">
        <SearchSort
          value={filters.sortBy}
          totalResults={totalResults}
          onChange={(value) => updateFilters({ sortBy: value })}
        />
      </div>

      <SearchResults teachers={results} onViewProfile={handleViewProfile} />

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
