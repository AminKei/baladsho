import {
  BgColorsOutlined,
  CameraOutlined,
  CodeOutlined,
  CustomerServiceOutlined,
  DeploymentUnitOutlined,
  LeftOutlined,
  TranslationOutlined,
} from "@ant-design/icons";
import { Button, Flex, Typography } from "antd";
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
  workout: DeploymentUnitOutlined,
};

type CategoryIconKey = keyof typeof categoryIcons;

function PopularCategories() {
  const navigate = useNavigate();

  const handleCategoryClick = (slug: string) => {
    navigate(ROUTES.CATEGORY_DETAIL.replace(":slug", encodeURIComponent(slug)));
  };

  return (
    <Flex vertical component="section" className="popular-categories" dir="rtl">
      <Flex
        align="flex-start"
        justify="space-between"
        gap={10}
        className="popular-categories__header"
      >
        <Flex vertical gap={4} className="popular-categories__heading">
          <Title level={4} className="popular-categories__title">
            {dictionary.home.categories.title}
          </Title>

          <Text className="popular-categories__description">
            {dictionary.home.categories.description}
          </Text>
        </Flex>

        <Button
          type="text"
          className="popular-categories__view-all"
          onClick={() => navigate(ROUTES.CATEGORIES)}
          icon={<LeftOutlined />}
          iconPlacement="end"
        >
          {dictionary.common.viewAll}
        </Button>
      </Flex>

      <Flex align="flex-start" gap={24} className="popular-categories__grid">
        {popularCategories.map((category) => {
          const Icon =
            categoryIcons[category.icon as CategoryIconKey] ?? CodeOutlined;

          return (
            <Button
              key={category.id}
              type="text"
              className="popular-categories__item"
              onClick={() => handleCategoryClick(category.slug)}
            >
              <Flex vertical align="center" gap={7}>
                <Flex
                  align="center"
                  justify="center"
                  className="popular-categories__icon"
                >
                  <Icon />
                </Flex>

                <Text className="popular-categories__item-title">
                  {category.title}
                </Text>
              </Flex>
            </Button>
          );
        })}
      </Flex>
    </Flex>
  );
}

export default PopularCategories;
