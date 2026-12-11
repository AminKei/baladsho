import { Button, Input } from "antd";
import { FilterOutlined, SearchOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeachersSearchBar.css";

interface TeachersSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick: () => void;
  onSearch?: () => void;
}

function TeachersSearchBar({
  value,
  onChange,
  onFilterClick,
  onSearch,
}: TeachersSearchBarProps) {
  return (
    <div className="teachers-search-bar">
      <div className="teachers-search-bar__field">
        <Input
          className="teachers-search-bar__input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onPressEnter={onSearch}
          placeholder={dictionary.teachers.search.placeholder}
          prefix={<SearchOutlined />}
          variant="borderless"
          allowClear
        />

        <Button
          className="teachers-search-bar__filter"
          icon={<FilterOutlined />}
          onClick={onFilterClick}
          aria-label={dictionary.teachers.search.filter}
        />
      </div>
    </div>
  );
}

export default TeachersSearchBar;
