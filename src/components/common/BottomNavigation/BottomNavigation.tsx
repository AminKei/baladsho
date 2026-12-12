import { Flex, Typography } from "antd";

import {
  HomeOutlined,
  AppstoreOutlined,
  HeartOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { NavLink } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";

import "./BottomNavigation.css";

const navigationItems = [
  {
    to: ROUTES.HOME,
    label: dictionary.navigation.home,
    icon: <HomeOutlined />,
    end: true,
  },
  {
    to: ROUTES.CATEGORIES,
    label: dictionary.navigation.categories,
    icon: <AppstoreOutlined />,
  },
  {
    to: ROUTES.FAVORITES,
    label: dictionary.navigation.favorites,
    icon: <HeartOutlined />,
  },
  {
    to: ROUTES.USER_PROFILE,
    label: dictionary.navigation.account,
    icon: <UserOutlined />,
  },
];

const BottomNavigation = () => {
  return (
    <nav
      className="bottom-navigation"
      aria-label={dictionary.navigation.mainNavigation}
      dir="rtl"
    >
      <Flex
        align="center"
        justify="space-around"
        style={{ width: "100%", height: "100%" }}
      >
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className="bottom-navigation__item"
            style={({ isActive }) => ({
              color: isActive
                ? "var(--app-primary)"
                : "var(--app-text-tertiary)",
              fontWeight: isActive ? 700 : 500,
            })}
          >
            <Flex
              vertical
              align="center"
              justify="center"
              gap={1}
              style={{
                minWidth: 0,
                minHeight: 48,
              }}
            >
              <span className="bottom-navigation__icon">{item.icon}</span>

              <Typography.Text
                style={{
                  color: "inherit",
                  fontSize: 11,
                  fontWeight: "inherit",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography.Text>
            </Flex>
          </NavLink>
        ))}
      </Flex>
    </nav>
  );
};

export default BottomNavigation;
