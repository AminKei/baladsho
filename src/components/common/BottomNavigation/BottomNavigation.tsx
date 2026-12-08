import {
  HomeOutlined,
  AppstoreOutlined,
  HeartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import {dictionary} from "@/dictionaries";

import "./BottomNavigation.css";

const navigationItems = [
  {
    to: "/",
    label: dictionary.navigation.home,
    icon: <HomeOutlined />,
    end: true,
  },
  {
    to: "/categories",
    label: dictionary.navigation.categories,
    icon: <AppstoreOutlined />,
  },
  {
    to: "/favorites",
    label: dictionary.navigation.favorites,
    icon: <HeartOutlined />,
  },
  {
    to: "/account",
    label: dictionary.navigation.account,
    icon: <UserOutlined />,
  },
];

function BottomNavigation() {
  return (
    <nav className="bottom-navigation">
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