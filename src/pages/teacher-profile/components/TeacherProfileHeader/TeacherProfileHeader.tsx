
import { Button, Typography } from "antd";
import {
  ArrowRightOutlined,
  FlagOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeacherProfileHeader.css";

const { Text } = Typography;

interface TeacherProfileHeaderProps {
  onBack: () => void;
  onReport: () => void;
}

function TeacherProfileHeader({
  onBack,
  onReport,
}: TeacherProfileHeaderProps) {
  return (
    <header className="teacher-profile-header" dir="rtl">
      <button
        type="button"
        className="teacher-profile-header__back"
        onClick={onBack}
        aria-label={dictionary.common.back}
      >
        <ArrowRightOutlined />
      </button>

      <div className="teacher-profile-header__title">
        <Text>{dictionary.teacher.profile.pageTitle}</Text>
      </div>

      <Button
        type="text"
        className="teacher-profile-header__report"
        icon={<FlagOutlined />}
        onClick={onReport}
        aria-label={dictionary.teacher.profile.report}
      />
    </header>
  );
}

export default TeacherProfileHeader;
