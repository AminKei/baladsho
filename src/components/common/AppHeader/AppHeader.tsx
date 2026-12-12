import { Button, Flex, Typography } from "antd";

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
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 34,
          height: 34,
          padding: 0,
          color: "var(--app-text)",
          fontSize: 18,
          borderRadius: 8,
        }}
      />

      <Link to={ROUTES.HOME} className="app-header__logo">
        <Flex align="center" gap={3} style={{ marginRight: "-60px" }}>
          <Flex
            align="center"
            justify="center"
            style={{
              width: 34,
              height: 34,
              flexShrink: 0,
              borderRadius: 10,
              color: "#fff",
              background: "var(--app-primary)",
              fontSize: 18,
            }}
          >
            <ReadOutlined />
          </Flex>

          <Flex vertical gap={0}>
            <Typography.Text
              strong
              style={{
                color: "var(--app-text)",
                fontSize: 16,
                lineHeight: 1.5,
              }}
            >
              {dictionary.common.appName}
            </Typography.Text>

            <Typography.Text
              style={{
                color: "var(--app-text-secondary)",
                fontSize: 9,
                lineHeight: 1.5,
                whiteSpace: "nowrap",
              }}
            >
              {dictionary.common.brandDescription}
            </Typography.Text>
          </Flex>
        </Flex>
      </Link>

      <Flex align="center" justify="flex-end">
        <Link to={ROUTES.TEACHER_LOGIN} className="app-header__teacher-link">
          <UsergroupAddOutlined />
          <span>{dictionary.navigation.teacherEntry}</span>
        </Link>
      </Flex>
    </header>
  );
}

export default AppHeader;
