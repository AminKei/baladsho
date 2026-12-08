
import { Checkbox, Select, Segmented, Space } from "antd";

import { dictionary } from "@/dictionaries";
import { searchFilterOptions } from "../../search.options";

import type { SearchFilters as SearchFiltersType } from "../../search.types";

import "./SearchFilters.css";

interface SearchFiltersProps {
  filters: SearchFiltersType;
  onChange: (updates: Partial<SearchFiltersType>) => void;
}

const SearchFilters = ({ filters, onChange }: SearchFiltersProps) => {
  const { search, categories } = dictionary;

  return (
    <div className="search-filters">
      <Select
        allowClear
        showSearch
        optionFilterProp="label"
        placeholder={categories.title}
        options={searchFilterOptions.categories}
        value={filters.categorySlug}
        onChange={(value) =>
          onChange({
            categorySlug: value,
            skillId: undefined,
          })
        }
      />

      <Segmented
        block
        value={filters.teachingMode}
        options={[
          { label: search.allModes, value: "all" },
          { label: categories.onlineTeachers, value: "online" },
          { label: categories.inPersonTeachers, value: "in-person" },
        ]}
        onChange={(value) =>
          onChange({
            teachingMode: value as SearchFiltersType["teachingMode"],
            ...(value === "online"
              ? { city: undefined }
              : {}),
          })
        }
      />

      <Space>
        <Checkbox
          checked={filters.onlyVerified}
          onChange={(event) =>
            onChange({ onlyVerified: event.target.checked })
          }
        >
          {search.onlyVerified}
        </Checkbox>
      </Space>
    </div>
  );
};

export default SearchFilters;
