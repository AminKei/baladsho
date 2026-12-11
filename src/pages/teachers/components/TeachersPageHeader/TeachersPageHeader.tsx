
import { Button, Typography } from "antd";
import { RightOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeachersPageHeader.css";

const { Title, Text } = Typography;

interface TeachersPageHeaderProps {
  onBack: () => void;
}

function TeachersPageHeader({ onBack }: TeachersPageHeaderProps) {
  return (
    <header className="teachers-page-header">
      <Button
        type="text"
        className="teachers-page-header__back"
        icon={<RightOutlined />}
        onClick={onBack}
        aria-label={dictionary.teachers.teachers.pageHeader.back}
      />

      <div className="teachers-page-header__content">
        <Title level={5} className="teachers-page-header__title">
          {dictionary.teachers.teachers.pageHeader.title}
        </Title>

        <Text className="teachers-page-header__description">
          {/* {dictionary.teachers.teachers.pageHeader.description} */}
        </Text>
      </div>
    </header>
  );
}

export default TeachersPageHeader;
