import { Input } from "antd";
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
        size="large"
        allowClear
        value={value}
        prefix={<SearchOutlined />}
        placeholder={dictionary.search.searchPlaceholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
};

export default SearchInput;