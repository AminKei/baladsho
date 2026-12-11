
import { Segmented } from "antd";

import { dictionary } from "@/dictionaries";

import "./TeachersSort.css";

export type TeachersSortValue = "relevant" | "newest" | "rating";

interface TeachersSortProps {
  value: TeachersSortValue;
  onChange: (value: TeachersSortValue) => void;
}

function TeachersSort({ value, onChange }: TeachersSortProps) {
  const options = [
    {
      label: dictionary.teachers.teachers.sort.relevant,
      value: "relevant",
    },
    {
      label: dictionary.teachers.teachers.sort.newest,
      value: "newest",
    },
    {
      label: dictionary.teachers.teachers.sort.rating,
      value: "rating",
    },
  ];

  return (
    <div className="teachers-sort">
      <Segmented
        block
        value={value}
        options={options}
        onChange={(selectedValue) =>
          onChange(selectedValue as TeachersSortValue)
        }
        className="teachers-sort__control"
      />
    </div>
  );
}

export default TeachersSort;
