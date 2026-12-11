
import { useState } from "react";
import { Button, Drawer, Input, Radio, Slider, Typography } from "antd";

import { dictionary } from "@/dictionaries";

import "./TeachersFilterDrawer.css";

const { Text } = Typography;

export interface TeachersFilters {
  teachingMode: "all" | "online" | "inPerson";
  city: string;
  priceRange: [number, number];
}

interface TeachersFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onApply: (filters: TeachersFilters) => void;
}

const initialFilters: TeachersFilters = {
  teachingMode: "all",
  city: "",
  priceRange: [0, 500000],
};

function TeachersFilterDrawer({
  open,
  onClose,
  onApply,
}: TeachersFilterDrawerProps) {
  const [filters, setFilters] = useState<TeachersFilters>(initialFilters);

  const updateFilters = (values: Partial<TeachersFilters>) => {
    setFilters((current) => ({ ...current, ...values }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="bottom"
      height="min(620px, 82%)"
      getContainer={false}
      rootClassName="teachers-filter-drawer"
      title={dictionary.teachers.filter.title}
      closable
      footer={
        <div className="teachers-filter-drawer__footer">
          <Button
            className="teachers-filter-drawer__reset"
            onClick={handleReset}
          >
            {dictionary.teachers.filter.reset}
          </Button>

          <Button
            type="primary"
            className="teachers-filter-drawer__apply"
            onClick={handleApply}
          >
            {dictionary.teachers.filter.apply}
          </Button>
        </div>
      }
    >
      <div className="teachers-filter-drawer__content">
        <section className="teachers-filter-drawer__section">
          <Text className="teachers-filter-drawer__label">
            {dictionary.teachers.filter.teachingMode}
          </Text>

          <Radio.Group
            value={filters.teachingMode}
            onChange={(event) =>
              updateFilters({ teachingMode: event.target.value })
            }
            className="teachers-filter-drawer__radio-group"
          >
            <Radio value="all">
              {dictionary.teachers.filter.allModes}
            </Radio>

            <Radio value="online">
              {dictionary.teachers.filter.online}
            </Radio>

            <Radio value="inPerson">
              {dictionary.teachers.filter.inPerson}
            </Radio>
          </Radio.Group>
        </section>

        <section className="teachers-filter-drawer__section">
          <Text className="teachers-filter-drawer__label">
            {dictionary.teachers.filter.city}
          </Text>

          <Input
            value={filters.city}
            onChange={(event) => updateFilters({ city: event.target.value })}
            placeholder={dictionary.teachers.filter.cityPlaceholder}
            className="teachers-filter-drawer__city-input"
          />
        </section>

        <section className="teachers-filter-drawer__section">
          <div className="teachers-filter-drawer__price-heading">
            <Text className="teachers-filter-drawer__label">
              {dictionary.teachers.filter.priceRange}
            </Text>

            <Text className="teachers-filter-drawer__price-value">
              {filters.priceRange[0].toLocaleString("fa-IR")} -
              {" "}
              {filters.priceRange[1].toLocaleString("fa-IR")}
              {" "}
              {dictionary.teachers.filter.currency}
            </Text>
          </div>

          <Slider
            range
            min={0}
            max={500000}
            step={10000}
            value={filters.priceRange}
            onChange={(value) =>
              updateFilters({
                priceRange: value as [number, number],
              })
            }
            tooltip={{
              formatter: (value) => value?.toLocaleString("fa-IR"),
            }}
          />
        </section>
      </div>
    </Drawer>
  );
}

export default TeachersFilterDrawer;
