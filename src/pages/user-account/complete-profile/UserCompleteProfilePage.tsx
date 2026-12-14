import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Avatar, Button, Flex, Form, Input, Typography, Upload } from "antd";

import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CompassOutlined,
  PictureOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";
import useUserProfileStore from "@/features/user-profile/store/user-profile.store";

import "./UserCompleteProfilePage.css";

const { Title, Text, Link: AntLink } = Typography;

interface ProfileFormValues {
  fullName: string;
}

interface LocationState {
  mobile?: string;
}

const avatarColors = ["#D9B8A1", "#B7C9D8", "#D8C1A7", "#AEB9AD", "#C8B5CE"];

function createAvatar(color: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="50" fill="${color}"/>
      <circle cx="50" cy="37" r="19" fill="#FFFFFF" opacity=".95"/>
      <path d="M15 100c2-25 16-38 35-38s33 13 35 38" fill="#FFFFFF" opacity=".95"/>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const presetAvatars = avatarColors.map(createAvatar);

function UserCompleteProfilePage() {
  const [avatar, setAvatar] = useState<string>();
  const [form] = Form.useForm<ProfileFormValues>();

  const navigate = useNavigate();
  const location = useLocation();

  const setProfile = useUserProfileStore((state) => state.setProfile);

  const { mobile } = (location.state as LocationState | null) ?? {};

  const handleBack = () => {
    navigate(ROUTES.USER_LOGIN, {
      state: { mobile },
    });
  };

  const handleAvatarSelect = (selectedAvatar: string) => {
    setAvatar(selectedAvatar);
  };

  const handleAvatarUpload = (file: File) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };

    reader.readAsDataURL(file);

    return false;
  };

  const handleSubmit = (values: ProfileFormValues) => {
    const nameParts = values.fullName.trim().split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ");

    setProfile({
      firstName,
      lastName,
      mobile,
      avatar,
    });

    navigate(ROUTES.USER_PROFILE, { replace: true });
  };

  return (
    <section className="user-complete-profile" dir="rtl">
      <header className="user-complete-profile__header">
        <Button
          type="text"
          className="user-complete-profile__back"
          icon={<ArrowRightOutlined />}
          onClick={handleBack}
        />

        <Flex vertical gap={2}>
          <Text className="user-complete-profile__header-title">
            {dictionary.auth.login} یا {dictionary.auth.register}
          </Text>

          <Text className="user-complete-profile__header-description">
            با شماره موبایل، بدون رمز عبور
          </Text>
        </Flex>
      </header>

      <div className="user-complete-profile__content">
        <Flex vertical align="center" className="user-complete-profile__intro">
          <div className="user-complete-profile__logo">
            <CompassOutlined />
          </div>

          <Title level={4} className="user-complete-profile__title">
            پروفایلت را کامل کن
          </Title>

          <Text className="user-complete-profile__description">
            شماره تایید شد. فقط کافیه نام را بنویسی، عکس پروفایل اختیاری است.
          </Text>
        </Flex>

        {mobile && (
          <Flex
            align="center"
            justify="flex-start"
            gap={8}
            className="user-complete-profile__verified"
          >
            <SafetyCertificateOutlined />
            <Text>شماره {mobile} تأیید شد</Text>
          </Flex>
        )}

        <Form<ProfileFormValues>
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="user-complete-profile__form"
        >
          <Form.Item
            name="fullName"
            label="نام و نام خانوادگی"
            rules={[
              {
                required: true,
                message: "نام و نام خانوادگی را وارد کنید.",
              },
              {
                validator: async (_, value: string) => {
                  if (!value || value.trim().split(/\s+/).length < 2) {
                    throw new Error("نام و نام خانوادگی را کامل وارد کنید.");
                  }
                },
              },
            ]}
          >
            <Input size="large" placeholder="مثلا سارا محمدی" maxLength={80} />
          </Form.Item>

          <div className="user-complete-profile__avatar-section">
            <Flex
              align="center"
              justify="space-between"
              className="user-complete-profile__avatar-heading"
            >
              <Text className="user-complete-profile__avatar-label">
                عکس پروفایل (اختیاری)
              </Text>

              <Button
                type="text"
                size="small"
                className="user-complete-profile__no-avatar"
                onClick={() => setAvatar(undefined)}
              >
                بدون عکس
              </Button>
            </Flex>

            <div className="user-complete-profile__avatar-picker">
              <div className="user-complete-profile__presets">
                {presetAvatars.map((preset, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`user-complete-profile__avatar-option ${
                      avatar === preset
                        ? "user-complete-profile__avatar-option--active"
                        : ""
                    }`}
                    onClick={() => handleAvatarSelect(preset)}
                    aria-label={`انتخاب آواتار ${index + 1}`}
                  >
                    <Avatar size={36} src={preset} />
                  </button>
                ))}
              </div>

              <Upload
                accept="image/*"
                showUploadList={false}
                beforeUpload={handleAvatarUpload}
              >
                <button type="button" className="user-complete-profile__upload">
                  <PictureOutlined />
                  <span>عکس خودم</span>
                </button>
              </Upload>
            </div>

            {avatar && (
              <Flex
                align="center"
                gap={8}
                className="user-complete-profile__selected"
              >
                <Avatar size={30} src={avatar} />
                <Text>تصویر پروفایل انتخاب شد.</Text>
              </Flex>
            )}

            <Text className="user-complete-profile__avatar-hint">
              عکس پروفایل اختیاری است. بعداً هم می‌توانی آن را تغییر بدهی.
            </Text>
          </div>

          <Form.Item className="user-complete-profile__submit">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              icon={<ArrowLeftOutlined />}
              iconPlacement="end"
            >
              ساخت حساب و ورود
            </Button>
          </Form.Item>
        </Form>

        <Text className="user-complete-profile__terms">
          با ورود،{" "}
          <AntLink onClick={() => navigate(ROUTES.TERMS)}>
            شرایط استفاده
          </AntLink>{" "}
          و سیاست حریم خصوصی بلدشو را می‌پذیرم.
        </Text>
      </div>
    </section>
  );
}

export default UserCompleteProfilePage;
