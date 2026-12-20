import { useState } from "react";
import { Button, Card, Flex, Typography } from "antd";
import { LoginOutlined, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";
import useUserProfileStore from "@/features/user-profile/store/user-profile.store";
import useUserSettingsStore from "@/features/user-settings/store/user-settings.store";
import { useUserAuth } from "@/features/authentication/hooks/useUserAuth";

import UserProfileCard from "./components/UserProfileCard/UserProfileCard";
import UserProfileEditSheet from "./components/UserProfileEditSheet/UserProfileEditSheet";
import UserAccountMenu from "./components/UserAccountMenu/UserAccountMenu";

import "./UserAccountPage.css";
import SectionNavigationHeader from "@/components/common/SectionNavigationHeader/SectionNavigationHeader";

const { Title, Text } = Typography;

function UserAccountPage() {
  const navigate = useNavigate();

  const [editSheetOpen, setEditSheetOpen] = useState(false);

  const profile = useUserProfileStore((state) => state.profile);
  const clearProfile = useUserProfileStore((state) => state.clearProfile);

  const notificationsEnabled = useUserSettingsStore(
    (state) => state.smsNotificationsEnabled,
  );

  const setSmsNotificationsEnabled = useUserSettingsStore(
    (state) => state.setSmsNotificationsEnabled,
  );

  const { logout } = useUserAuth();

  const handleLogin = () => {
    navigate(ROUTES.USER_LOGIN);
  };

  const handleLogout = () => {
    logout();
    clearProfile();
    setEditSheetOpen(false);

    navigate(ROUTES.USER_LOGIN, { replace: true });
  };

  const profileLabels = {
    active: "حساب فعال",
    inactive: "حساب غیرفعال",
    joinedAt: "عضویت از",
    saved: "ذخیره‌شده",
    reviews: "نظرات",
    contactRequests: "درخواست تماس",
    edit: dictionary.common.edit,
  };

  const menuLabels = {
    favorites: "علاقه‌مندی‌های من",
    settings: "تنظیمات حساب",
    categories: "دسته‌بندی مهارت‌ها",
    support: "پشتیبانی و راهنما",
    terms: "شرایط استفاده",
    notifications: "دریافت اعلان پیامکی",
  };

  return (
    <section className="user-account-page" dir="rtl">
      <SectionNavigationHeader title={dictionary.navigation.account} />

      {profile ? (
        <>
          <UserProfileCard
            profile={profile}
            labels={profileLabels}
            onEdit={() => setEditSheetOpen(true)}
          />

          <UserAccountMenu
            variant="authenticated"
            labels={menuLabels as any}
            notificationsEnabled={notificationsEnabled}
            onNotificationsChange={setSmsNotificationsEnabled}
            onFavoritesClick={() => navigate(ROUTES.FAVORITES)}
            onSettingsClick={() => setEditSheetOpen(true)}
            onCategoriesClick={() => navigate(ROUTES.CATEGORIES)}
            onSupportClick={() => navigate(ROUTES.SUPPORT)}
            onTermsClick={() => navigate(ROUTES.TERMS)}
          />

          <Card className="user-account-page__logout-card">
            <Button
              danger
              size="large"
              block
              icon={<LogoutOutlined />}
              onClick={handleLogout}
            >
              {dictionary.auth.logout}
            </Button>
          </Card>

          <UserProfileEditSheet
            open={editSheetOpen}
            onClose={() => setEditSheetOpen(false)}
          />
        </>
      ) : (
        <>
          <Card className="user-account-page__welcome-card">
            <div className="user-account-page__decoration user-account-page__decoration--one" />
            <div className="user-account-page__decoration user-account-page__decoration--two" />

            <Flex
              vertical
              gap={14}
              className="user-account-page__welcome-content"
            >
              <Flex justify="flex-end">
                <span className="user-account-page__welcome-icon">
                  <UserOutlined />
                </span>
              </Flex>

              <Flex vertical gap={8}>
                <Title level={5} className="user-account-page__welcome-title">
                  {dictionary.user.auth.loginToBaladSho}
                </Title>

                <Text className="user-account-page__welcome-description">
                  {dictionary.common.brandDescription}
                </Text>
              </Flex>

              <Button
                className="user-account-page__login-button"
                icon={<LoginOutlined />}
                onClick={handleLogin}
              >
                {dictionary.auth.login} / {dictionary.auth.register}
              </Button>
            </Flex>
          </Card>

          <UserAccountMenu
            variant="guest"
            labels={menuLabels as any}
            notificationsEnabled={notificationsEnabled}
            onNotificationsChange={setSmsNotificationsEnabled}
            onFavoritesClick={() => navigate(ROUTES.FAVORITES)}
            onSettingsClick={() => navigate(ROUTES.USER_LOGIN)}
            onCategoriesClick={() => navigate(ROUTES.CATEGORIES)}
            onSupportClick={() => navigate(ROUTES.SUPPORT)}
            onTermsClick={() => navigate(ROUTES.TERMS)}
          />
        </>
      )}
    </section>
  );
}

export default UserAccountPage;
