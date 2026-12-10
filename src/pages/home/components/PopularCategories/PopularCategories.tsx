
import {
  BgColorsOutlined,
  CameraOutlined,
  CodeOutlined,
  CustomerServiceOutlined,
  LeftOutlined,
  TranslationOutlined,
} from "@ant-design/icons";
import { Typography } from "antd";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import { popularCategories } from "./categories.data";

import "./PopularCategories.css";

const { Title, Text } = Typography;

const categoryIcons = {
  music: CustomerServiceOutlined,
  programming: CodeOutlined,
  languages: TranslationOutlined,
  design: BgColorsOutlined,
  photography: CameraOutlined,
};

type CategoryIconKey = keyof typeof categoryIcons;

function PopularCategories() {
  const navigate = useNavigate();

  const handleCategoryClick = (slug: string) => {
    navigate(
      ROUTES.CATEGORY_DETAIL.replace(
        ":slug",
        encodeURIComponent(slug),
      ),
    );
  };

  return (
    <section className="popular-categories" dir="rtl">
      <div className="popular-categories__header">
        <div className="popular-categories__heading">
          <Title level={4} className="popular-categories__title">
            {dictionary.home.categories.title}
          </Title>

          <Text className="popular-categories__description">
            {dictionary.home.categories.description}
          </Text>
        </div>

        <button
          type="button"
          className="popular-categories__view-all"
          onClick={() => navigate(ROUTES.CATEGORIES)}
        >
          <span>{dictionary.common.viewAll}</span>
          <LeftOutlined />
        </button>
      </div>

      <div className="popular-categories__grid">
        {popularCategories.map((category) => {
          const Icon =
            categoryIcons[category.icon as CategoryIconKey] ??
            CodeOutlined;

          return (
            <button
              type="button"
              key={category.id}
              className="popular-categories__item"
              onClick={() => handleCategoryClick(category.slug)}
            >
              <span className="popular-categories__icon">
                <Icon />
              </span>

              <span className="popular-categories__item-title">
                {category.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default PopularCategories;
