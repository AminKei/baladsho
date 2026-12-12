
import { Button } from "antd";

import { dictionary } from "@/dictionaries";

import type { SearchSortOption } from "../../search.types";

import "./SearchSort.css";

interface SearchSortProps {
  value: SearchSortOption;
  totalResults: number;
  onChange: (value: SearchSortOption) => void;
}

const SearchSort = ({
  value,
  totalResults,
  onChange,
}: SearchSortProps) => {
  const { search } = dictionary;

  const options: {
    label: string;
    value: SearchSortOption;
  }[] = [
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
  ];

  return (
    <div className="search-sort">
      <div className="search-sort__count">
        {totalResults} {search.resultCount}
      </div>

      <div className="search-sort__options">
        {options.map((option) => (
          <Button
            key={option.value}
            type="text"
            className={`search-sort__option ${
              value === option.value ? "is-selected" : ""
            }`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SearchSort;
