
import { Select, Typography } from "antd";

import { dictionary } from "@/dictionaries";

import type { SearchSortOption } from "../../search.types";

import "./SearchSort.css";

interface SearchSortProps {
  value: SearchSortOption;
  onChange: (value: SearchSortOption) => void;
}

const SearchSort = ({ value, onChange }: SearchSortProps) => {
  const { search } = dictionary;

  return (
    <div className="search-sort">
      <Typography.Text type="secondary">
        {search.sortLabel}
      </Typography.Text>

      <Select
        value={value}
        variant="borderless"
        options={[
          {
            label: search.sortOptions.relevance,
            value: "relevance",
          },
          {
            label: search.sortOptions.newest,
            value: "newest",
          },
          {
            label: search.sortOptions.highestRated,
            value: "highest-rated",
          },
        ]}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchSort;
