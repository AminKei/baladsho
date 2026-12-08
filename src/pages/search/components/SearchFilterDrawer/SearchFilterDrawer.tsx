
import { Button, Drawer, Select, Space } from "antd";

import { dictionary } from "@/dictionaries";
import { skillsByCategory } from "@/pages/category-detail/category-detail.data";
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
  const { search } = dictionary;

  const availableSkills = filters.categorySlug
    ? skillsByCategory[filters.categorySlug] ?? []
    : Object.values(skillsByCategory).flat();

  const skillOptions = availableSkills
    .filter((skill) => skill.isActive)
    .map((skill) => ({
      label: skill.title,
      value: skill.id,
    }));

  const showCityFilter = filters.teachingMode !== "online";

  return (
    <Drawer
      title={search.advancedFilters}
      placement="bottom"
      open={open}
      onClose={onClose}
      height="75%"
      getContainer={false}
      rootStyle={{ position: "absolute" }}
      rootClassName="search-filter-drawer-root"
      className="search-filter-drawer"
      footer={
        <Space className="search-filter-drawer__footer">
          <Button onClick={onReset}>
            {search.clearFilters}
          </Button>

          <Button type="primary" onClick={onClose}>
            {search.applyFilters}
          </Button>
        </Space>
      }
    >
      <div className="search-filter-drawer__content">
        <div className="search-filter-drawer__field">
          <label>{search.skill}</label>

          <Select
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder={search.selectSkill}
            options={skillOptions}
            value={filters.skillId}
            onChange={(value) => onChange({ skillId: value })}
          />
        </div>

        {showCityFilter && (
          <div className="search-filter-drawer__field">
            <label>{search.city}</label>

            <Select
              allowClear
              showSearch
              optionFilterProp="label"
              placeholder={search.selectCity}
              options={searchFilterOptions.cities}
              value={filters.city}
              onChange={(value) => onChange({ city: value })}
            />
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default SearchFilterDrawer;
