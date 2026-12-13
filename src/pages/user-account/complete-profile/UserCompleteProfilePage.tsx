
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Avatar,
  Button,
  Card,
  Flex,
  Form,
  Input,
  Typography,
  Upload,
} from "antd";
import {
  CameraOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";
import useUserProfileStore from "@/features/user-profile/store/user-profile.store";

import "./UserCompleteProfilePage.css";

const { Title, Text } = Typography;

interface ProfileFormValues {
  firstName: string;
  lastName: string;
}

interface LocationState {
  mobile?: string;
}

function UserCompleteProfilePage() {
  const [avatar, setAvatar] = useState<string>();

  const navigate = useNavigate();
  const location = useLocation();

  const setProfile = useUserProfileStore((state) => state.setProfile);

  const { mobile } = (location.state as LocationState | null) ?? {};

  const handleAvatarChange = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setAvatar(imageUrl);

    return false;
  };

  const handleSubmit = (values: ProfileFormValues) => {
    setProfile({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      mobile,
      avatar,
    });

    navigate(ROUTES.USER_PROFILE, { replace: true });
  };

  return (
    <section className="user-complete-profile" dir="rtl">
      <Flex vertical align="center" className="user-complete-profile__content">
        <Title level={4} className="user-complete-profile__title">
          تکمیل اطلاعات حساب
        </Title>

        <Text className="user-complete-profile__description">
          برای ساخت حساب کاربری، اطلاعات خود را وارد کنید.
        </Text>

        <Card className="user-complete-profile__card">
          <Flex vertical align="center" gap={12}>
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={handleAvatarChange}
            >
              <div className="user-complete-profile__avatar-wrapper">
                <Avatar
                  size={104}
                  src={avatar}
                  icon={<UserOutlined />}
                  className="user-complete-profile__avatar"
                />
                <span className="user-complete-profile__camera">
                  <CameraOutlined />
                </span>
              </div>
            </Upload>

            <Text className="user-complete-profile__avatar-hint">
              تصویر پروفایل (اختیاری)
            </Text>
          </Flex>

          <Form<ProfileFormValues>
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
            className="user-complete-profile__form"
          >
            <Form.Item
              name="firstName"
              label="نام"
              rules={[{ required: true, message: "نام را وارد کنید." }]}
            >
              <Input size="large" placeholder="نام خود را وارد کنید" />
            </Form.Item>

            <Form.Item
              name="lastName"
              label="نام خانوادگی"
              rules={[
                {
                  required: true,
                  message: "نام خانوادگی را وارد کنید.",
                },
              ]}
            >
              <Input
                size="large"
                placeholder="نام خانوادگی خود را وارد کنید"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
            >
              {dictionary.common.continue}
            </Button>
          </Form>
        </Card>
      </Flex>
    </section>
  );
}

export default UserCompleteProfilePage;
