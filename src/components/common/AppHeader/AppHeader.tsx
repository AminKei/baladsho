
import { Button, Typography } from "antd";

import {
  MenuOutlined,
  ReadOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";

import { Link } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import "./AppHeader.css";

interface AppHeaderProps {
  onMenuClick: () => void;
}

function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <header className="app-header" dir="rtl">
      <Button
        type="text"
        icon={<MenuOutlined />}
        aria-label={dictionary.navigation.menu}
        onClick={onMenuClick}
        className="app-header__menu-button"
      />

      <Link to={ROUTES.HOME} className="app-header__logo">
        <span className="app-header__logo-icon">
          <ReadOutlined />
        </span>

        <span className="app-header__logo-content">
          <Typography.Text strong className="app-header__logo-title">
            بلدشو
          </Typography.Text>

          <Typography.Text className="app-header__logo-description">
            {dictionary.common.brandDescription}
          </Typography.Text>
        </span>
      </Link>

      <div className="app-header__actions">
        <Link
          to={ROUTES.TEACHER_LOGIN}
          className="app-header__teacher-link"
        >
          <UsergroupAddOutlined />

          <span>{dictionary.navigation.teacherEntry}</span>
        </Link>
      </div>
    </header>
  );
}

export default AppHeader;
