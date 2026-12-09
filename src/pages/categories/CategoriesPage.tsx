import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import CategoriesHeader from "./components/CategoriesHeader/CategoriesHeader";
import CategoriesSearch from "./components/CategoriesSearch/CategoriesSearch";
import CategoriesGrid from "./components/CategoriesGrid/CategoriesGrid";

import { categories } from "./categories.data";
import { skillsByCategory } from "@/pages/category-detail/category-detail.data";

import "./CategoriesPage.css";

function CategoriesPage() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const activeCategories = useMemo(
    () => categories.filter((category) => category.isActive),
    [],
  );

  const totalSkills = useMemo(() => {
    return activeCategories.reduce((total, category) => {
      const activeSkills =
        skillsByCategory[category.slug]?.filter(
          (skill) => skill.isActive,
        ) ?? [];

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
        skillsByCategory[category.slug]?.filter(
          (skill) => skill.isActive,
        ) ?? [];

      const hasMatchingSkill = skills.some((skill) =>
        skill.title.toLocaleLowerCase("fa").includes(query),
      );

      return (
        title.includes(query) ||
        description.includes(query) ||
        hasMatchingSkill
      );
    });
  }, [searchValue, activeCategories]);

  const handleCategoryClick = (slug: string) => {
    navigate(
      ROUTES.CATEGORY_DETAIL.replace(
        ":slug",
        encodeURIComponent(slug),
      ),
    );
  };

  return (
    <main className="categories-page">
      <CategoriesHeader
        categoriesCount={activeCategories.length}
        skillsCount={totalSkills}
      />

      <section className="categories-page__search">
        <CategoriesSearch
          value={searchValue}
          onChange={setSearchValue}
          onSearch={setSearchValue}
        />
      </section>

      <section className="categories-page__results">
        <h2 className="categories-page__results-title">
          {dictionary.categories.allCategories}
        </h2>

        <CategoriesGrid
          categories={filteredCategories}
          onCategoryClick={handleCategoryClick}
        />
      </section>
    </main>
  );
}

export default CategoriesPage;