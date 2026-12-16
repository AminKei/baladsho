import { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Descriptions,
  Flex,
  Modal,
  Switch,
  Tag,
  Typography,
} from "antd";

import {
  CheckCircleFilled,
  EditOutlined,
  LogoutOutlined,
  StarFilled,
  UserOutlined,
  EyeOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";
import AppModal from "@/components/ui/AppModal/AppModal";
import { TeacherProfileForm } from "../profile-management/TeacherProfileManagementPage";
import type { TeacherProfileFormValues } from "../profile-management/TeacherProfileManagementPage";

import "./TeacherDashboardPage.css";

const { Title, Text, Paragraph } = Typography;

const weeklyViews = [
  { day: "شنبه", views: 12 },
  { day: "یکشنبه", views: 19 },
  { day: "دوشنبه", views: 8 },
  { day: "سه‌شنبه", views: 25 },
  { day: "چهارشنبه", views: 16 },
  { day: "پنجشنبه", views: 30 },
  { day: "جمعه", views: 21 },
];

const emptyProfile: TeacherProfileFormValues = {
  firstName: "",
  lastName: "",
  introduction: "",
  experience: "",
  category: "",
  subSkill: "",
  teachingMode: "online",
  city: "",
  institute: "",
};

function displayValue(value?: string) {
  return value?.trim() || "ثبت نشده";
}

function TeacherDashboardPage() {
  const navigate = useNavigate();
  const { logout } = useTeacherAuth();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isProfileActive, setIsProfileActive] = useState(true);

  const [profile, setProfile] =
    useState<TeacherProfileFormValues>(emptyProfile);

  const [avatarUrl, setAvatarUrl] = useState<string>();

  const openEditModal = () => setIsEditModalOpen(true);
  const closeEditModal = () => setIsEditModalOpen(false);

  const handleProfileSaved = (
    values: TeacherProfileFormValues,
    newAvatarUrl?: string,
  ) => {
    setProfile(values);

    if (newAvatarUrl) {
      setAvatarUrl(newAvatarUrl);
    }

    closeEditModal();
  };

  const handleLogout = () => {
    Modal.confirm({
      title: "خروج از پنل مدرس",
      content: "آیا برای خروج از حساب مدرس مطمئن هستید؟",
      okText: "خروج از پنل",
      cancelText: "انصراف",
      okButtonProps: { danger: true },
      onOk: () => {
        logout();
        navigate(ROUTES.TEACHER_LOGIN, { replace: true });
      },
    });
  };

  const totalViews = weeklyViews.reduce((total, item) => total + item.views, 0);

  const maxViews = Math.max(...weeklyViews.map((item) => item.views));

  const fullName =
    `${profile.firstName} ${profile.lastName}`.trim() || "مدرس عزیز";

  const teachingModeLabel =
    profile.teachingMode === "in-person" ? "حضوری" : "آنلاین";

  return (
    <div className="teacher-dashboard">
      <Card className="teacher-dashboard__status-card">
        <Flex align="center" justify="space-between" gap={12}>
          <Flex vertical gap={5} className="teacher-dashboard__status-content">
            <Flex align="center" gap={7}>
              <Text strong>
                {isProfileActive
                  ? "پروفایل شما فعال است"
                  : "پروفایل شما غیرفعال است"}
              </Text>

              <span
                className={`teacher-dashboard__status-dot ${
                  isProfileActive ? "is-active" : "is-inactive"
                }`}
              />
            </Flex>

            <Text type="secondary">
              {isProfileActive
                ? "پروفایل شما در جستجوی بلدشو برای هنرجویان نمایش داده می‌شود."
                : "پروفایل شما در جستجوی بلدشو به هنرجویان نمایش داده نمی‌شود."}
            </Text>
          </Flex>

          <Switch
            checked={isProfileActive}
            onChange={setIsProfileActive}
            aria-label="فعال یا غیرفعال کردن پروفایل"
          />
        </Flex>
      </Card>

      <Card className="teacher-dashboard__profile-card">
        <Flex
          align="center"
          gap={12}
          className="teacher-dashboard__profile-top"
        >
          <Avatar
            size={68}
            src={avatarUrl}
            icon={<UserOutlined />}
            className="teacher-dashboard__avatar"
          />

          <Flex vertical flex={1} gap={6} className="teacher-dashboard__info">
            <Flex align="center" gap={6} wrap="wrap">
              <Text strong>{fullName}</Text>
              <CheckCircleFilled className="teacher-dashboard__verified" />
            </Flex>
            

            <Text type="secondary">{displayValue(profile.subSkill)}</Text>

            <Flex align="center" gap={8} wrap="wrap">
              <Tag>{teachingModeLabel}</Tag>

              <Text className="teacher-dashboard__rating">
                <StarFilled /> ۵.۰
              </Text>
            </Flex>
          </Flex>
            <Flex justify="flex-start">
          <Button
            size="small"
            icon={<EditOutlined />}
            className="teacher-dashboard__edit-button"
            onClick={openEditModal}
          >
            ویرایش اطلاعات
          </Button>
        </Flex>
        </Flex>

      

        <div className="teacher-dashboard__stats">
          <div>
            <Title level={4}>۰</Title>
            <Text type="secondary">بازدید پروفایل</Text>
          </div>

          <div>
            <Title level={4}>۵.۰</Title>
            <Text type="secondary">امتیاز</Text>
          </div>

          <div>
            <Title level={4}>۰</Title>
            <Text type="secondary">تعداد نظرات</Text>
          </div>

          <div>
            <Title level={4}>۰</Title>
            <Text type="secondary">ذخیره پروفایل</Text>
          </div>
        </div>
      </Card>

      <Card className="teacher-dashboard__details-card">
        <Flex align="center" justify="space-between" gap={8}>
          <Text strong>اطلاعات منتشرشده پروفایل</Text>

          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={openEditModal}
          >
            ویرایش
          </Button>
        </Flex>

        <Text className="teacher-dashboard__details-caption">
          اطلاعات زیر در پروفایل عمومی شما به هنرجویان نمایش داده می‌شود.
        </Text>

        <div className="teacher-dashboard__details-section">
          <Text className="teacher-dashboard__details-label">اطلاعات شخصی</Text>

          <Descriptions column={1} size="small">
            <Descriptions.Item label="نام و نام خانوادگی">
              {displayValue(fullName === "مدرس عزیز" ? "" : fullName)}
            </Descriptions.Item>
            <Descriptions.Item label="تصویر پروفایل">
              {avatarUrl ? "تصویر انتخاب شده" : "تصویری انتخاب نشده"}
            </Descriptions.Item>
          </Descriptions>
        </div>

        <div className="teacher-dashboard__details-section">
          <Text className="teacher-dashboard__details-label">تخصص و مهارت</Text>

          <Descriptions column={1} size="small">
            <Descriptions.Item label="دسته‌بندی اصلی">
              {displayValue(profile.category)}
            </Descriptions.Item>
            <Descriptions.Item label="مهارت تخصصی">
              {displayValue(profile.subSkill)}
            </Descriptions.Item>
          </Descriptions>
        </div>

        <div className="teacher-dashboard__details-section">
          <Text className="teacher-dashboard__details-label">نحوه تدریس</Text>

          <Descriptions column={1} size="small">
            <Descriptions.Item label="شیوه برگزاری کلاس">
              {teachingModeLabel}
            </Descriptions.Item>

            {profile.teachingMode === "in-person" && (
              <>
                <Descriptions.Item label="شهر محل تدریس">
                  {displayValue(profile.city)}
                </Descriptions.Item>
                <Descriptions.Item label="مؤسسه">
                  {displayValue(profile.institute)}
                </Descriptions.Item>
              </>
            )}
          </Descriptions>
        </div>

        <div className="teacher-dashboard__details-section">
          <Text className="teacher-dashboard__details-label">معرفی مدرس</Text>
          <Paragraph className="teacher-dashboard__details-paragraph">
            {displayValue(profile.introduction)}
          </Paragraph>
        </div>

        <div className="teacher-dashboard__details-section">
          <Text className="teacher-dashboard__details-label">
            سوابق و تجربه تدریس
          </Text>
          <Paragraph className="teacher-dashboard__details-paragraph">
            {displayValue(profile.experience)}
          </Paragraph>
        </div>
      </Card>

      <Card className="teacher-dashboard__views-card">
        <Flex
          align="center"
          justify="space-between"
          className="teacher-dashboard__views-header"
        >
          <Flex align="center" gap={8}>
            <EyeOutlined />
            <Text strong>آمار بازدید پروفایل</Text>
          </Flex>

          <Tag>۷ روز اخیر</Tag>
        </Flex>

        <div className="teacher-dashboard__views-summary">
          <Text type="secondary">مجموع بازدیدها</Text>
          <Title level={3}>{totalViews.toLocaleString("fa-IR")}</Title>
          <Text type="secondary">بازدید در ۷ روز گذشته</Text>
        </div>

        <div
          className="teacher-dashboard__chart"
          role="img"
          aria-label="نمودار نمونه بازدید پروفایل در هفت روز گذشته"
        >
          {weeklyViews.map((item) => (
            <div className="teacher-dashboard__chart-column" key={item.day}>
              <Text className="teacher-dashboard__chart-value">
                {item.views.toLocaleString("fa-IR")}
              </Text>

              <div className="teacher-dashboard__chart-bar-wrapper">
                <div
                  className="teacher-dashboard__chart-bar"
                  style={{
                    height: `${(item.views / maxViews) * 100}%`,
                  }}
                />
              </div>

              <Text className="teacher-dashboard__chart-label">{item.day}</Text>
            </div>
          ))}
        </div>

        <Text className="teacher-dashboard__chart-note">
          این آمار فعلاً نمونه است و پس از اتصال به API با بازدیدهای واقعی
          جایگزین می‌شود.
        </Text>
      </Card>

      <Card className="teacher-dashboard__logout-card">
        <Flex align="center" justify="space-between" gap={12}>
          <Flex vertical gap={4}>
            <Text strong>خروج از حساب مدرس</Text>
            <Text type="secondary">برای خروج از پنل مدرس اقدام کنید.</Text>
          </Flex>

          <Button danger icon={<LogoutOutlined />} onClick={handleLogout}>
            خروج
          </Button>
        </Flex>
      </Card>

      <AppModal
        title="ویرایش اطلاعات مدرس"
        open={isEditModalOpen}
        onCancel={closeEditModal}
        footer={null}
        width={430}
        destroyOnClose
        className="teacher-profile-edit-modal"
      >
        <TeacherProfileForm
          initialValues={profile}
          initialAvatarUrl={avatarUrl}
          onCancel={closeEditModal}
          onSaved={handleProfileSaved}
        />
      </AppModal>
    </div>
  );
}

export default TeacherDashboardPage;
