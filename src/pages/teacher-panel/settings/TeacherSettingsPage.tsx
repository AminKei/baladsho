
import { useState } from "react";
import {
  Button,
  Card,
  Flex,
  Modal,
  Switch,
  Typography,
  message,
} from "antd";
import {
  ArrowRightOutlined,
  BellOutlined,
  DeleteOutlined,
  FileTextOutlined,
  LockOutlined,
  LogoutOutlined,
  MoonOutlined,
  QuestionCircleOutlined,
  SafetyOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";

import "./TeacherSettingsPage.css";

const { Title, Text } = Typography;

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  danger?: boolean;
  onClick?: () => void;
  action?: React.ReactNode;
}

function SettingItem({
  icon,
  title,
  description,
  danger = false,
  onClick,
  action,
}: SettingItemProps) {
  return (
    <div
      className={`teacher-setting-item ${
        danger ? "teacher-setting-item--danger" : ""
      }`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="teacher-setting-item__icon">{icon}</div>

      <div className="teacher-setting-item__content">
        <Text strong>{title}</Text>
        {description && <Text type="secondary">{description}</Text>}
      </div>

      {action}
    </div>
  );
}

function TeacherSettingsPage() {
  const navigate = useNavigate();
  const { logout } = useTeacherAuth();

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    Modal.confirm({
      title: "خروج از حساب کاربری",
      content: "آیا برای خروج از حساب استاد مطمئن هستید؟",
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
    Modal.confirm({
      title: "حذف حساب استاد",
      content:
        "حذف حساب در حال حاضر به سرویس سرور متصل نیست. این عملیات فعلاً قابل انجام نیست.",
      okText: "متوجه شدم",
      cancelText: "انصراف",
      onOk: () => message.info("حذف حساب پس از اتصال بک‌اند فعال می‌شود."),
    });
  };

  return (
    <div className="teacher-settings-page">
      <Flex align="center" gap={12} className="teacher-settings-page__header">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(ROUTES.TEACHER_DASHBOARD)}
        />

        <div>
          <Title level={4}>تنظیمات</Title>
          <Text type="secondary">مدیریت تنظیمات حساب استاد</Text>
        </div>
      </Flex>

      <Card bordered={false} className="teacher-settings-page__card">
        <Title level={5}>تنظیمات عمومی</Title>

        <SettingItem
          icon={darkMode ? <MoonOutlined /> : <SunOutlined />}
          title="حالت تاریک"
          description="تغییر ظاهر برنامه"
          action={
            <Switch
              checked={darkMode}
              onChange={setDarkMode}
              aria-label="حالت تاریک"
            />
          }
        />

        <SettingItem
          icon={<BellOutlined />}
          title="اعلان‌ها"
          description="دریافت اطلاع‌رسانی‌های برنامه"
          action={
            <Switch
              checked={notifications}
              onChange={setNotifications}
              aria-label="اعلان‌ها"
            />
          }
        />
      </Card>

      <Card bordered={false} className="teacher-settings-page__card">
        <Title level={5}>حریم خصوصی و پشتیبانی</Title>

        <SettingItem
          icon={<LockOutlined />}
          title="امنیت حساب"
          description="مدیریت امنیت و دسترسی حساب"
          onClick={() => message.info("این بخش بعداً تکمیل می‌شود.")}
        />

        <SettingItem
          icon={<SafetyOutlined />}
          title="حریم خصوصی"
          description="مشاهده سیاست حفظ حریم خصوصی"
          onClick={() => navigate(ROUTES.PRIVACY)}
        />

        <SettingItem
          icon={<FileTextOutlined />}
          title="قوانین و مقررات"
          description="مطالعه قوانین استفاده از بلدشو"
          onClick={() => navigate(ROUTES.TERMS)}
        />

        <SettingItem
          icon={<QuestionCircleOutlined />}
          title="پشتیبانی"
          description="ارتباط با تیم پشتیبانی"
          onClick={() => navigate(ROUTES.SUPPORT)}
        />
      </Card>

      <Card bordered={false} className="teacher-settings-page__card">
        <Title level={5}>حساب کاربری</Title>

        <SettingItem
          icon={<LogoutOutlined />}
          title="خروج از حساب"
          description="خروج از حساب کاربری استاد"
          onClick={handleLogout}
        />

        <SettingItem
          icon={<DeleteOutlined />}
          title="حذف حساب استاد"
          description="درخواست حذف حساب کاربری"
          danger
          onClick={handleDeleteAccount}
        />
      </Card>

      <div className="teacher-settings-page__version">
        <Text type="secondary">بلدشو · نسخه ۱.۰.۰</Text>
      </div>
    </div>
  );
}

export default TeacherSettingsPage;
