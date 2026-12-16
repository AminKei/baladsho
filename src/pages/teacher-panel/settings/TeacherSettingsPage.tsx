import { Card, Flex, Modal, Switch, Typography, message } from "antd";

import {
  BellOutlined,
  DeleteOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MoonOutlined,
  SunOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";

import "./TeacherSettingsPage.css";
import { useThemeStore } from "@/store/theme.store";

const { Title, Text } = Typography;

function TeacherSettingsPage() {
  const navigate = useNavigate();
  const { logout } = useTeacherAuth();

  const { mode, setMode } = useThemeStore();
  const [notifications, setNotifications] = useState(true);

  const isDarkMode = mode === "dark";

  const handleThemeChange = (checked: boolean) => {
    setMode(checked ? "dark" : "light");
  };

  const handleLogout = () => {
    Modal.confirm({
      title: "خروج از حساب مدرس",
      content: "آیا برای خروج از حساب مدرس مطمئن هستید؟",
      okText: "خروج",
      cancelText: "انصراف",
      okButtonProps: { danger: true },
      onOk: () => {
        logout();
        navigate(ROUTES.TEACHER_LOGIN, { replace: true });
      },
    });
  };

  const handleDeleteAccount = () => {
    Modal.info({
      title: "حذف حساب مدرس",
      content:
        "امکان حذف حساب پس از راه‌اندازی سرویس مربوطه در دسترس قرار می‌گیرد.",
      okText: "متوجه شدم",
    });
  };

  return (
    <div className="teacher-settings-page">
      <div className="teacher-settings-page__intro">
        <Title level={4}>تنظیمات</Title>
        <Text type="secondary">
          تنظیمات و ترجیحات حساب مدرس خود را مدیریت کنید.
        </Text>
      </div>

      <Card
        className="teacher-settings-page__card"
        title="تنظیمات عمومی"
      >
        <Flex align="center" gap={12} className="teacher-settings-item">
          <div className="teacher-settings-item__icon">
            {isDarkMode ? <MoonOutlined /> : <SunOutlined />}
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>حالت تاریک</Text>
            <Text type="secondary">تغییر ظاهر برنامه</Text>
          </Flex>

          <Switch
            checked={isDarkMode}
            onChange={handleThemeChange}
            aria-label="حالت تاریک"
          />
        </Flex>

        <Flex align="center" gap={12} className="teacher-settings-item">
          <div className="teacher-settings-item__icon">
            <BellOutlined />
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>اعلان‌ها</Text>
            <Text type="secondary">دریافت اطلاع‌رسانی‌های برنامه</Text>
          </Flex>

          <Switch
            checked={notifications}
            onChange={(checked) => {
              setNotifications(checked);
              message.success(
                checked ? "اعلان‌ها فعال شدند." : "اعلان‌ها غیرفعال شدند.",
              );
            }}
            aria-label="اعلان‌ها"
          />
        </Flex>
      </Card>

      <Card
        className="teacher-settings-page__card"
        title="راهنما و پشتیبانی"
      >
        <Flex
          align="center"
          gap={12}
          className="teacher-settings-item teacher-settings-item--clickable"
          onClick={() => navigate(ROUTES.TERMS)}
        >
          <div className="teacher-settings-item__icon">
            <FileTextOutlined />
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>قوانین و مقررات</Text>
            <Text type="secondary">مطالعه قوانین استفاده از بلدشو</Text>
          </Flex>
        </Flex>

        <Flex
          align="center"
          gap={12}
          className="teacher-settings-item teacher-settings-item--clickable"
          onClick={() => navigate(ROUTES.SUPPORT)}
        >
          <div className="teacher-settings-item__icon">
            <CustomerServiceOutlined />
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>پشتیبانی</Text>
            <Text type="secondary">ارتباط با تیم پشتیبانی</Text>
          </Flex>
        </Flex>
      </Card>

      <Card
        className="teacher-settings-page__card"
        title="حساب کاربری"
      >
        <Flex
          align="center"
          gap={12}
          className="teacher-settings-item teacher-settings-item--clickable"
          onClick={handleLogout}
        >
          <div className="teacher-settings-item__icon">
            <LogoutOutlined />
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>خروج از حساب</Text>
            <Text type="secondary">خروج از حساب کاربری مدرس</Text>
          </Flex>
        </Flex>

        <Flex
          align="center"
          gap={12}
          className="teacher-settings-item teacher-settings-item--clickable teacher-settings-item--danger"
          onClick={handleDeleteAccount}
        >
          <div className="teacher-settings-item__icon">
            <DeleteOutlined />
          </div>

          <Flex flex={1} vertical gap={4}>
            <Text strong>حذف حساب مدرس</Text>
            <Text type="secondary">درخواست حذف حساب کاربری</Text>
          </Flex>
        </Flex>
      </Card>

      <div className="teacher-settings-page__version">
        <Text type="secondary">بلدشو · نسخه ۱.۰.۰</Text>
      </div>
    </div>
  );
}

export default TeacherSettingsPage;
