import type { ReactNode } from "react";

import { Card, Divider, Flex, Switch, Typography } from "antd";

import {
  HeartOutlined,
  AppstoreOutlined,
  CustomerServiceOutlined,
  FileTextOutlined,
  BellOutlined,
  StarOutlined,
  BellFilled,
  LeftOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";

import { useThemeStore } from "@/store/theme.store";

import "./UserAccountMenu.css";

const { Text } = Typography;

interface MenuItem {
  key: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

interface UserAccountMenuProps {
  variant?: "guest" | "authenticated";
  labels: {
    favorites: string;
    settings: string;
    categories: string;
    support: string;
    theme: string;
    terms: string;
    notifications: string;
  };
  notificationsEnabled: boolean;
  onNotificationsChange: (enabled: boolean) => void;
  onFavoritesClick: () => void;
  onSettingsClick: () => void;
  onCategoriesClick: () => void;
  onSupportClick: () => void;
  onTermsClick: () => void;
}

function UserAccountMenu({
  variant = "authenticated",
  labels,
  notificationsEnabled,
  onNotificationsChange,
  onFavoritesClick,
  onCategoriesClick,
  onSupportClick,
  onTermsClick,
}: UserAccountMenuProps) {
  const isGuest = variant === "guest";

  const { mode, setMode } = useThemeStore();

  const isDarkMode = mode === "dark";

  const handleThemeChange = (checked: boolean) => {
    setMode(checked ? "dark" : "light");
  };

  const menuItems: MenuItem[] = [
    {
      key: "favorites",
      label: labels.favorites,
      icon: <HeartOutlined />,
      onClick: onFavoritesClick,
    },
    {
      key: "categories",
      label: labels.categories,
      icon: <AppstoreOutlined />,
      onClick: onCategoriesClick,
    },
    {
      key: "support",
      label: labels.support,
      icon: <CustomerServiceOutlined />,
      onClick: onSupportClick,
    },
    ...(!isGuest
      ? [
          {
            key: "terms",
            label: labels.terms,
            icon: <FileTextOutlined />,
            onClick: onTermsClick,
          },
        ]
      : []),
  ];

  return (
    <Flex vertical gap={12} className="user-account-menu">
      {isGuest && (
        <Card className="user-account-menu__benefits-card">
          <Text className="user-account-menu__benefits-title">
            با حساب کاربری چه چیزهایی داری؟
          </Text>

          <Flex vertical gap={10}>
            <Flex align="center" gap={10}>
              <span className="user-account-menu__benefit-icon">
                <HeartOutlined />
              </span>

              <Text className="user-account-menu__benefit-label">
                ذخیره مدرسین در علاقه‌مندی‌ها
              </Text>
            </Flex>

            <Flex align="center" gap={10}>
              <span className="user-account-menu__benefit-icon">
                <StarOutlined />
              </span>

              <Text className="user-account-menu__benefit-label">
                ثبت نظر و امتیاز برای مدرسین
              </Text>
            </Flex>

            <Flex align="center" gap={10}>
              <span className="user-account-menu__benefit-icon">
                <BellFilled />
              </span>

              <Text className="user-account-menu__benefit-label">
                اطلاع از مدرسین جدید مهارت مورد علاقه
              </Text>
            </Flex>
          </Flex>
        </Card>
      )}

      <Card
        className="user-account-menu__list-card"
        styles={{ body: { padding: 0 } }}
      >
        {menuItems.map((item, index) => (
          <div key={item.key}>
            <button
              type="button"
              className="user-account-menu__item"
              onClick={item.onClick}
            >
              <Flex align="center" gap={12}>
                <span className="user-account-menu__item-icon">
                  {item.icon}
                </span>

                <Text className="user-account-menu__item-label">
                  {item.label}
                </Text>
              </Flex>

              <LeftOutlined className="user-account-menu__arrow" />
            </button>

            {index !== menuItems.length - 1 && <Divider />}
          </div>
        ))}

        {!isGuest && (
          <>
            <Divider />

            {/* Theme */}
            <Flex
              align="center"
              justify="space-between"
              className="user-account-menu__notification"
            >
              <Flex align="center" gap={12}>
                <span className="user-account-menu__item-icon">
                  {isDarkMode ? <MoonOutlined /> : <SunOutlined />}
                </span>

                <Flex vertical gap={2}>
                  <Text className="user-account-menu__item-label">
                    {labels.theme}
                  </Text>

                  <Text className="user-account-menu__theme-status">
                    {isDarkMode ? "حالت تاریک" : "حالت روشن"}
                  </Text>
                </Flex>
              </Flex>

              <Switch
                checked={isDarkMode}
                onChange={handleThemeChange}
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
              />
            </Flex>

            <Divider />

            {/* Notifications */}
            <Flex
              align="center"
              justify="space-between"
              className="user-account-menu__notification"
            >
              <Flex align="center" gap={12}>
                <span className="user-account-menu__item-icon">
                  <BellOutlined />
                </span>

                <Text className="user-account-menu__item-label">
                  {labels.notifications}
                </Text>
              </Flex>

              <Switch
                checked={notificationsEnabled}
                onChange={onNotificationsChange}
              />
            </Flex>
          </>
        )}
      </Card>
    </Flex>
  );
}

export default UserAccountMenu;
