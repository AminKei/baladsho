
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import PageSection from "@/components/common/PageSection/PageSection";
import { dictionary } from "@/dictionaries";

import { categories } from "./categories.data";
import CategoriesHeader from "./components/CategoriesHeader/CategoriesHeader";
import CategoriesSearch from "./components/CategoriesSearch/CategoriesSearch";
import CategoriesGrid from "./components/CategoriesGrid/CategoriesGrid";

import "./CategoriesPage.css";

function CategoriesPage() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const filteredCategories = useMemo(() => {
    const query = searchValue.trim().toLocaleLowerCase();

    if (!query) return categories;

    return categories.filter((category) => {
      const title = category.title.toLocaleLowerCase();
      const description = category.description.toLocaleLowerCase();

      return title.includes(query) || description.includes(query);
    });
  }, [searchValue]);

  const handleCategoryClick = (slug: string) => {
    navigate(
      ROUTES.CATEGORY_DETAIL.replace(":slug", encodeURIComponent(slug))
    );
  };

  return (
    <main className="categories-page">
      <CategoriesHeader />

      <div className="categories-page__search">
        <CategoriesSearch
          value={searchValue}
          onChange={setSearchValue}
        />
      </div>

      <PageSection
        title={dictionary.categories.title}
        description={dictionary.categories.description}
      >
        <CategoriesGrid
          categories={filteredCategories}
          onCategoryClick={handleCategoryClick}
        />
      </PageSection>
    </main>
  );
}

export default CategoriesPage;
