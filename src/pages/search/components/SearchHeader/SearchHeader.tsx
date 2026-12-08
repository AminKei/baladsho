import { SearchOutlined } from "@ant-design/icons";
import { Typography } from "antd";


import "./SearchHeader.css";
import search from "@/dictionaries/fa/search";

interface SearchHeaderProps {
  totalResults: number;
}

const SearchHeader = ({ totalResults }: SearchHeaderProps) => {

  return (
    <div className="search-header">
      <div className="search-header__content">
        <div className="search-header__icon">
          <SearchOutlined />
        </div>

        <div className="search-header__text">
          <Typography.Title level={4}>
            {search.title}
          </Typography.Title>

          <Typography.Text type="secondary">
            {search.description}
          </Typography.Text>
        </div>
      </div>

      <div className="search-header__count">
        <Typography.Text>
          {totalResults} {search.resultCount}
        </Typography.Text>
      </div>
    </div>
  );
};

export default SearchHeader;