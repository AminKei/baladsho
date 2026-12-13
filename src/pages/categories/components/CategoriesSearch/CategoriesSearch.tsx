
import { Flex, Input, Button } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import type { FormEvent } from "react";

import { dictionary } from "@/dictionaries";

import "./CategoriesSearch.css";

interface CategoriesSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
}

function CategoriesSearch({
  value,
  onChange,
  onSearch,
}: CategoriesSearchProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(value.trim());
  };

  return (
    <Flex
      component="form"
      className="categories-search"
      align="center"
      dir="rtl"
      onSubmit={handleSubmit as any}
    >
      <Input
        className="categories-search__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={dictionary.categories.searchPlaceholder}
        prefix={<SearchOutlined />}
        allowClear
      />

      <Button
        className="categories-search__submit"
        type="primary"
        htmlType="submit"
        icon={<SearchOutlined />}
        aria-label={dictionary.common.search}
      />
    </Flex>
  );
}

export default CategoriesSearch;
