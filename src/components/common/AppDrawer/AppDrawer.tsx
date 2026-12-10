
import { useState } from "react";
import { Drawer, Switch } from "antd";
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
  RightOutlined,
  SunOutlined,
  MoonOutlined,
  LeftOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";
import { useThemeStore } from "@/store/theme.store";

import "./AppDrawer.css";

interface AppDrawerProps {
  open: boolean;
  onClose: () => void;
  container: HTMLElement | null;
}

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

  return (
    <Drawer
      title={
        <div className="drawer-title" dir="rtl">
          <span className="drawer-title-icon">
            <ReadOutlined />
          </span>

          <span className="drawer-title-text">
            {dictionary.common.appName}
          </span>
        </div>
      }
      placement="right"
      open={open}
      onClose={onClose}
      width={320}
      getContainer={container ? () => container : false}
      rootStyle={{ position: "absolute" }}
      rootClassName="app-drawer-root"
      className="app-drawer"
      closeIcon={<span className="drawer-close-icon">×</span>}
    >
      <div className="app-drawer__inner" dir="rtl">
        <div className="app-drawer__scroll">
          <button
            type="button"
            className="drawer-login-card"
            onClick={() => go(ROUTES.USER_LOGIN)}
          >
            <div className="drawer-login-card__content">
              <div className="drawer-login-card__title">
                ورود به حساب کاربری
              </div>

              <div className="drawer-login-card__subtitle">
                مدرس‌ها رو ذخیره و دنبال کن
              </div>
            </div>

            <LeftOutlined className="drawer-login-card__arrow" />
          </button>

          <nav className="drawer-menu">
            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.HOME)}
            >
              <span className="drawer-menu-item__icon">
                <HomeOutlined />
              </span>
              <span>صفحه اصلی</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.SEARCH)}
            >
              <span className="drawer-menu-item__icon">
                <SearchOutlined />
              </span>
              <span>جستجوی مدرس</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.CATEGORIES)}
            >
              <span className="drawer-menu-item__icon">
                <AppstoreOutlined />
              </span>
              <span>دسته‌بندی مهارت‌ها</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.FAVORITES)}
            >
              <span className="drawer-menu-item__icon">
                <HeartOutlined />
              </span>
              <span>علاقه‌مندی‌های من</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.USER_PROFILE)}
            >
              <span className="drawer-menu-item__icon">
                <UserOutlined />
              </span>
              <span>حساب کاربری</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.SUPPORT)}
            >
              <span className="drawer-menu-item__icon">
                <CustomerServiceOutlined />
              </span>
              <span>پشتیبانی</span>
            </button>

            <button
              type="button"
              className="drawer-menu-item"
              onClick={() => go(ROUTES.TERMS)}
            >
              <span className="drawer-menu-item__icon">
                <FileTextOutlined />
              </span>
              <span>شرایط استفاده</span>
            </button>
          </nav>

          <section className="drawer-teacher-section">
            <div className="drawer-teacher-section__title">
              فضای مدرسان (مستقل از حساب کاربری)
            </div>

            <button
              type="button"
              className="drawer-teacher-item"
              onClick={() => go(ROUTES.TEACHER_LOGIN)}
            >
              <div className="drawer-teacher-item__content">
                <div className="drawer-teacher-item__title">
                  ورود مدرسان
                </div>

                <div className="drawer-teacher-item__subtitle">
                  مخصوص مدرسان تأییدشده
                </div>
              </div>

              <span className="drawer-teacher-item__icon">
                <LoginOutlined />
              </span>
            </button>

            <button
              type="button"
              className="drawer-teacher-item"
              onClick={() => go(ROUTES.TEACHER_REGISTER)}
            >
              <div className="drawer-teacher-item__content">
                <div className="drawer-teacher-item__title">
                  ثبت‌نام مدرس
                </div>

                <div className="drawer-teacher-item__subtitle">
                  ساخت پروفایل تدریس جدید
                </div>
              </div>

              <span className="drawer-teacher-item__icon">
                <UserAddOutlined />
              </span>
            </button>
             <div className="drawer-theme">
          <div className="drawer-theme__info">
            <span className="drawer-theme__icon">
              {isDark ? <MoonOutlined /> : <SunOutlined />}
            </span>

            <div className="drawer-theme__text">
              <span className="drawer-theme__title">
                {isDark ? "حالت تاریک" : "حالت روشن"}
              </span>

              <span className="drawer-theme__description">
                تغییر ظاهر برنامه
              </span>
            </div>
          </div>

          <Switch
            checked={isDark}
            onChange={handleThemeChange}
            size="small"
            aria-label="تغییر حالت نمایش"
          />
        </div>
          </section>
        </div>

       
      </div>
    </Drawer>
  );
}

export default AppDrawer;
