
import { RightOutlined } from "@ant-design/icons";
import { Typography } from "antd";

import search from "@/dictionaries/fa/search";

import "./SearchHeader.css";

const SearchHeader = () => {
  return (
    <div className="search-header">
      <div className="search-header__content">
        <div className="search-header__icon">
          <RightOutlined />
        </div>

        <div className="search-header__text">
          <Typography.Title level={5}>
            {search.title}
          </Typography.Title>

          <Typography.Text type="secondary">
            {search.description}
          </Typography.Text>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;
