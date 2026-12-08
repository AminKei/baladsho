
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { dictionary } from "@/dictionaries";
import "./CategoriesSearch.css";

interface CategoriesSearchProps {
  value: string;
  onChange: (value: string) => void;
}

function CategoriesSearch({
  value,
  onChange,
}: CategoriesSearchProps) {
  return (
    <Input
      className="categories-search"
      size="large"
      allowClear
      prefix={<SearchOutlined />}
      placeholder={dictionary.home.searchPlaceholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default CategoriesSearch;
