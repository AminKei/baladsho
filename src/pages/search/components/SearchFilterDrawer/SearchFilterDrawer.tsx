import { Button, Drawer, Switch } from "antd";
import { CloseOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";
import { searchFilterOptions } from "../../search.options";

import type { SearchFilters } from "../../search.types";

import "./SearchFilterDrawer.css";

interface SearchFilterDrawerProps {
  open: boolean;
  filters: SearchFilters;
  onClose: () => void;
  onChange: (updates: Partial<SearchFilters>) => void;
  onReset: () => void;
}

const SearchFilterDrawer = ({
  open,
  filters,
  onClose,
  onChange,
  onReset,
}: SearchFilterDrawerProps) => {
  const { search, categories } = dictionary;

  const handleCategoryChange = (categorySlug: string) => {
    onChange({
      categorySlug:
        filters.categorySlug === categorySlug ? undefined : categorySlug,
      skillId: undefined,
    });
  };

  const handleCityChange = (city: string) => {
    onChange({
      city: filters.city === city ? undefined : city,
    });
  };

  const handleModeChange = (teachingMode: SearchFilters["teachingMode"]) => {
    onChange({
      teachingMode,
      ...(teachingMode === "online" ? { city: undefined } : {}),
    });
  };

  const modes = [
    { label: search.allModes, value: "all" },
    { label: categories.onlineTeachers, value: "online" },
    {
      label: categories.inPersonTeachers,
      value: "in-person",
    },
  ] as const;

  return (
    <Drawer
      placement="bottom"
      open={open}
      onClose={onClose}
      height="70%"
      title={null}
      closable={false}
      getContainer={false}
      rootStyle={{ position: "absolute" }}
      rootClassName="search-filter-drawer-root"
      className="search-filter-drawer"
      footer={
        <div className="search-filter-drawer__footer">
          <Button className="search-filter-drawer__reset" onClick={onReset}>
            {search.clearFilters}
          </Button>

          <Button
            type="primary"
            className="search-filter-drawer__apply"
            onClick={onClose}
          >
            {search.applyFilters}
          </Button>
        </div>
      }
    >
      <div className="search-filter-drawer__content">
        <div className="search-filter-drawer__handle" />

        <div className="search-filter-drawer__header">
          <div className="search-filter-drawer__heading">
            <h3>{search.advancedFilters}</h3>
            <p>{search.description}</p>
          </div>

          <Button
            type="text"
            className="search-filter-drawer__close"
            icon={<CloseOutlined />}
            onClick={onClose}
            aria-label={search.advancedFilters}
          />
        </div>

        <section className="search-filter-drawer__section">
          <h4>{categories.title}</h4>

          <div className="search-filter-drawer__chips">
            {searchFilterOptions.categories.map((category) => {
              const selected = filters.categorySlug === category.value;

              return (
                <Button
                  key={category.value}
                  className={`search-filter-drawer__chip ${
                    selected ? "is-selected" : ""
                  }`}
                  onClick={() => handleCategoryChange(String(category.value))}
                >
                  {category.label}
                </Button>
              );
            })}
          </div>
        </section>

        <section className="search-filter-drawer__section">
          <h4>{search.teachingMode}</h4>

          <h4>{dictionary.common.techType}</h4>
          <div className="search-filter-drawer__mode-options">
            {modes.map((mode) => (
              <Button
                key={mode.value}
                className={`search-filter-drawer__mode ${
                  filters.teachingMode === mode.value ? "is-selected" : ""
                }`}
                onClick={() =>
                  handleModeChange(mode.value as SearchFilters["teachingMode"])
                }
              >
                {mode.label}
              </Button>
            ))}
          </div>
        </section>
        {filters.teachingMode !== "online" && (
          <section className="search-filter-drawer__section">
            <h4>{search.city}</h4>

            <div className="search-filter-drawer__chips search-filter-drawer__cities">
              {searchFilterOptions.cities.map((city) => {
                const selected = filters.city === city.value;

                return (
                  <Button
                    key={city.value}
                    className={`search-filter-drawer__chip ${
                      selected ? "is-selected" : ""
                    }`}
                    onClick={() => handleCityChange(String(city.value))}
                  >
                    {city.label}
                  </Button>
                );
              })}
            </div>
          </section>
        )}

        <section className="search-filter-drawer__verified">
          <div className="search-filter-drawer__verified-text">
            <h4>{search.onlyVerified}</h4>
          </div>

          <Switch
            checked={filters.onlyVerified}
            onChange={(checked) => onChange({ onlyVerified: checked })}
          />
        </section>
      </div>
    </Drawer>
  );
};

export default SearchFilterDrawer;
