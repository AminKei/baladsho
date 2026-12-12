import { Button, Card, Drawer, Flex, Switch, Typography } from "antd";
import {
  HomeOutlined,
  SearchOutlined,
  AppstoreOutlined,
  HeartOutlined,
  UserOutlined,
  CustomerServiceOutlined,
  FileTextOutlined,
  LoginOutlined,
  UserAddOutlined,
  ReadOutlined,
  SunOutlined,
  MoonOutlined,
  LeftOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";
import { useThemeStore } from "@/store/theme.store";

import "./AppDrawer.css";

const { Text } = Typography;

interface AppDrawerProps {
  open: boolean;
  onClose: () => void;
  container: HTMLElement | null;
}

const menuItems = [
  { label: "صفحه اصلی", icon: <HomeOutlined />, path: ROUTES.HOME },
  { label: "جستجوی مدرس", icon: <SearchOutlined />, path: ROUTES.SEARCH },
  {
    label: "دسته‌بندی مهارت‌ها",
    icon: <AppstoreOutlined />,
    path: ROUTES.CATEGORIES,
  },
  {
    label: "علاقه‌مندی‌های من",
    icon: <HeartOutlined />,
    path: ROUTES.FAVORITES,
  },
  { label: "حساب کاربری", icon: <UserOutlined />, path: ROUTES.USER_PROFILE },
  {
    label: "پشتیبانی",
    icon: <CustomerServiceOutlined />,
    path: ROUTES.SUPPORT,
  },
  { label: "شرایط استفاده", icon: <FileTextOutlined />, path: ROUTES.TERMS },
];

function AppDrawer({ open, onClose, container }: AppDrawerProps) {
  const navigate = useNavigate();

  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  const isDark = mode === "dark";

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleThemeChange = (checked: boolean) => {
    setMode(checked ? "dark" : "light");
  };

  const renderMenuButton = (
    label: string,
    icon: React.ReactNode,
    path: string,
  ) => (
    <Button
      key={path}
      type="text"
      block
      onClick={() => go(path)}
      icon={icon}
      style={{
        height: 46,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 12,
        paddingInline: 8,
        color: "var(--app-text-secondary)",
        fontFamily: "inherit",
        fontSize: 12,
        textAlign: "right",
      }}
    >
      {label}
    </Button>
  );

  return (
    <Drawer
      title={
        <Flex align="center" gap={2} dir="rtl">
          <Flex
            align="center"
            justify="center"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "var(--app-primary)",
              color: "#fff",
              fontSize: 17,
            }}
          >
            <ReadOutlined />
          </Flex>

          <Text strong style={{ color: "var(--app-text)", fontSize: 17 }}>
            {dictionary.common.appName}
          </Text>
        </Flex>
      }
      placement="right"
      open={open}
      onClose={onClose}
      width={320}
      getContainer={container ? () => container : false}
      rootStyle={{ position: "absolute" }}
      rootClassName="app-drawer-root"
      className="app-drawer"
      closeIcon={<span style={{ fontSize: 22 }}>×</span>}
    >
      <Flex
        vertical
        dir="rtl"
        style={{
          minHeight: "100%",
          padding: "14px 18px 16px",
          background: "var(--app-surface)",
        }}
      >
        <Flex vertical flex={1} gap={2}>
          <Card
            hoverable
            onClick={() => go(ROUTES.USER_LOGIN)}
            styles={{
              body: { padding: 14 },
            }}
            style={{
              marginBottom: 8,
              borderColor: "var(--app-primary-soft)",
              borderRadius: 13,
              background: "var(--app-primary-soft)",
              cursor: "pointer",
            }}
          >
            <Flex align="center" justify="space-between">
              <Flex vertical gap={1}>
                <Text
                  strong
                  style={{ color: "var(--app-primary)", fontSize: 13 }}
                >
                  ورود به حساب کاربری
                </Text>

                <Text type="secondary" style={{ fontSize: 11 }}>
                  مدرس‌ها رو ذخیره و دنبال کن
                </Text>
              </Flex>

              <LeftOutlined style={{ color: "var(--app-primary)" }} />
            </Flex>
          </Card>

          <Flex vertical gap={2}>
            {menuItems.map((item) =>
              renderMenuButton(item.label, item.icon, item.path),
            )}
          </Flex>

          <Flex
            vertical
            gap={2}
            style={{
              paddingTop: 14,
              marginTop: 8,
              borderTop: "1px solid var(--app-border)",
            }}
          >
            <Text
              type="secondary"
              style={{ fontSize: 10, paddingInline: 3, marginBottom: 5 }}
            >
              فضای مدرسان (مستقل از حساب کاربری)
            </Text>

            <Button
              type="text"
              block
              onClick={() => go(ROUTES.TEACHER_LOGIN)}
              style={{ height: 54, paddingInline: 5, textAlign: "right" }}
            >
              <Flex
                align="center"
                justify="space-between"
                style={{ width: "100%" }}
              >
                <Flex vertical align="flex-start" gap={1}>
                  <Text
                    style={{
                      color: "var(--app-text)",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    ورود مدرسان
                  </Text>
                  <Text type="secondary" style={{ fontSize: 10 }}>
                    مخصوص مدرسان تأییدشده
                  </Text>
                </Flex>
                <LoginOutlined
                  style={{ color: "var(--app-primary)", fontSize: 16 }}
                />
              </Flex>
            </Button>

            <Button
              type="text"
              block
              onClick={() => go(ROUTES.TEACHER_REGISTER)}
              style={{ height: 54, paddingInline: 5, textAlign: "right" }}
            >
              <Flex
                align="center"
                justify="space-between"
                style={{ width: "100%" }}
              >
                <Flex vertical align="flex-start" gap={1}>
                  <Text
                    style={{
                      color: "var(--app-text)",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    ثبت‌نام مدرس
                  </Text>
                  <Text type="secondary" style={{ fontSize: 10 }}>
                    ساخت پروفایل تدریس جدید
                  </Text>
                </Flex>
                <UserAddOutlined
                  style={{ color: "var(--app-primary)", fontSize: 16 }}
                />
              </Flex>
            </Button>

            <Card
              styles={{ body: { padding: "9px 12px" } }}
              style={{
                marginTop: 12,
                borderColor: "var(--app-border)",
                borderRadius: 12,
                background: "var(--app-surface-secondary)",
              }}
            >
              <Flex align="center" justify="space-between" gap={2}>
                <Flex align="center" gap={2}>
                  <Flex
                    align="center"
                    justify="center"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: "var(--app-primary-soft)",
                      color: "var(--app-primary)",
                    }}
                  >
                    {isDark ? <MoonOutlined /> : <SunOutlined />}
                  </Flex>

                  <Flex vertical gap={0}>
                    <Text
                      style={{
                        color: "var(--app-text)",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {isDark ? "حالت تاریک" : "حالت روشن"}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 10 }}>
                      تغییر ظاهر برنامه
                    </Text>
                  </Flex>
                </Flex>

                <Switch
                  checked={isDark}
                  onChange={handleThemeChange}
                  size="small"
                  aria-label="تغییر حالت نمایش"
                />
              </Flex>
            </Card>
          </Flex>
        </Flex>
      </Flex>
    </Drawer>
  );
}

export default AppDrawer;
