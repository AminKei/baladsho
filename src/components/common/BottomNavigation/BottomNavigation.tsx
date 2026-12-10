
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

function BottomNavigation() {
  return (
    <nav
      className="bottom-navigation"
      aria-label={dictionary.navigation.mainNavigation}
      dir="rtl"
    >
      {navigationItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `bottom-navigation__item ${
              isActive ? "bottom-navigation__item--active" : ""
            }`
          }
        >
          <span className="bottom-navigation__icon">
            {item.icon}
          </span>

          <span className="bottom-navigation__label">
            {item.label}
          </span>
        </NavLink>
      ))}
    </nav>
  );
}

export default BottomNavigation;
