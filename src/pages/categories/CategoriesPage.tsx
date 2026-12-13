import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Typography, theme } from "antd";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import CategoriesHeader from "./components/CategoriesHeader/CategoriesHeader";
import CategoriesSearch from "./components/CategoriesSearch/CategoriesSearch";
import CategoriesGrid from "./components/CategoriesGrid/CategoriesGrid";

import { categories } from "./categories.data";
import { skillsByCategory } from "@/pages/category-detail/category-detail.data";

const { Title } = Typography;

function CategoriesPage() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const { token } = theme.useToken();

  const activeCategories = useMemo(
    () => categories.filter((category) => category.isActive),
    [],
  );

  const totalSkills = useMemo(() => {
    return activeCategories.reduce((total, category) => {
      const activeSkills =
        skillsByCategory[category.slug]?.filter((skill) => skill.isActive) ??
        [];

      return total + activeSkills.length;
    }, 0);
  }, [activeCategories]);

  const filteredCategories = useMemo(() => {
    const query = searchValue.trim().toLocaleLowerCase("fa");

    if (!query) return activeCategories;

    return activeCategories.filter((category) => {
      const title = category.title.toLocaleLowerCase("fa");
      const description = category.description.toLocaleLowerCase("fa");

      const skills =
        skillsByCategory[category.slug]?.filter((skill) => skill.isActive) ??
        [];

      const hasMatchingSkill = skills.some((skill) =>
        skill.title.toLocaleLowerCase("fa").includes(query),
      );

      return (
        title.includes(query) || description.includes(query) || hasMatchingSkill
      );
    });
  }, [searchValue, activeCategories]);

  const handleCategoryClick = (slug: string) => {
    navigate(ROUTES.CATEGORY_DETAIL.replace(":slug", encodeURIComponent(slug)));
  };

  return (
    <Flex
      vertical
      style={{
        width: "100%",
        minHeight: "100%",
        paddingBottom: 100,
        background: token.colorBgContainer,
      }}
    >
      <CategoriesHeader
        categoriesCount={activeCategories.length}
        skillsCount={totalSkills}
      />

      <Flex
        style={{
          width: "100%",
          padding: "12px 16px",
        }}
      >
        <CategoriesSearch
          value={searchValue}
          onChange={setSearchValue}
          onSearch={setSearchValue}
        />
      </Flex>

      <Flex
        vertical
        gap={12}
        style={{
          padding: "8px 16px 16px",
        }}
      >
        <Title
          level={5}
          style={{
            margin: 0,
            color: token.colorText,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {dictionary.categories.allCategories}
        </Title>

        <CategoriesGrid
          categories={filteredCategories}
          onCategoryClick={handleCategoryClick}
        />
      </Flex>
    </Flex>
  );
}

export default CategoriesPage;
