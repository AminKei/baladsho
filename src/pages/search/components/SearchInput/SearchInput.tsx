
import { Button, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./SearchInput.css";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput = ({ value, onChange }: SearchInputProps) => {
  return (
    <div className="search-input">
      <Input
        allowClear
        value={value}
        prefix={<SearchOutlined className="search-input__prefix-icon" />}
        placeholder={dictionary.search.searchPlaceholder}
        onChange={(event) => onChange(event.target.value)}
      />

      <Button
        type="primary"
        className="search-input__button"
        icon={<SearchOutlined />}
        aria-label={dictionary.search.searchPlaceholder}
      />
    </div>
  );
};

export default SearchInput;
