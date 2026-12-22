import { useEffect, useState } from "react";
import { Avatar, Button, Drawer, Flex, Form, Input, Upload } from "antd";
import { CameraOutlined, UserOutlined } from "@ant-design/icons";

import useUserProfileStore from "@/features/user-profile/store/user-profile.store";
import { dictionary } from "@/dictionaries";

import "./UserProfileEditSheet.css";
import Text from "antd/es/typography/Text";

interface UserProfileEditSheetProps {
  open: boolean;
  onClose: () => void;
}

interface ProfileFormValues {
  firstName: string;
  lastName: string;
  email?: string;
  city?: string;
  mobile?: string;
}

function UserProfileEditSheet({ open, onClose }: UserProfileEditSheetProps) {
  const [form] = Form.useForm<ProfileFormValues>();
  const [avatar, setAvatar] = useState<string>();

  const profile = useUserProfileStore((state) => state.profile);
  const updateProfile = useUserProfileStore((state) => state.updateProfile);

  useEffect(() => {
    if (!open || !profile) return;

    form.setFieldsValue({
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      city: profile.city,
      mobile: profile.mobile,
    });

    setAvatar(profile.avatar);
  }, [open, profile, form]);

  const handleAvatarChange = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setAvatar(imageUrl);

    return false;
  };

  const handleSubmit = (values: ProfileFormValues) => {
    updateProfile({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email?.trim(),
      city: values.city?.trim(),
      mobile: values.mobile?.trim(),
      avatar,
    });

    onClose();
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="bottom"
      height="auto"
      closable={false}
      title={null}
      getContainer={false}
      rootStyle={{ position: "absolute" }}
      className="user-profile-edit-sheet"
      rootClassName="user-profile-edit-sheet-root"
    >
      <div className="user-profile-edit-sheet__handle" />

      <Flex vertical gap={20}>
        <div className="user-profile-edit-sheet__header">
          <Text>{dictionary.user.editProfile}</Text>
        </div>

        <Flex vertical align="center" gap={8}>
          <Upload
            accept="image/*"
            showUploadList={false}
            beforeUpload={handleAvatarChange}
          >
            <div className="user-profile-edit-sheet__avatar-wrapper">
              <Avatar size={88} src={avatar} icon={<UserOutlined />} />
              <span className="user-profile-edit-sheet__camera">
                <CameraOutlined />
              </span>
            </div>
          </Upload>

          <Text className="user-profile-edit-sheet__avatar-hint">
            {dictionary.user.changePictureProfile}
          </Text>
        </Flex>

        <Form<ProfileFormValues>
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="user-profile-edit-sheet__form"
        >
          <Form.Item
            name="firstName"
            label="نام"
            rules={[{ required: true, message: "نام را وارد کنید." }]}
          >
            <Input size="large" placeholder="نام" />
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
            <Input size="large" placeholder="نام خانوادگی" />
          </Form.Item>

          <Form.Item name="email" label="ایمیل">
            <Input size="large" type="email" placeholder="ایمیل" />
          </Form.Item>

          <Form.Item name="city" label="شهر">
            <Input size="large" placeholder="شهر محل سکونت" />
          </Form.Item>

          <Form.Item name="mobile" label={dictionary.auth.mobile}>
            <Input size="large" placeholder="شماره موبایل" />
          </Form.Item>

          <Flex gap={12} className="user-profile-edit-sheet__actions">
            <Button size="large" block onClick={onClose}>
              {dictionary.common.cancel}
            </Button>

            <Button type="primary" size="large" block htmlType="submit">
              {dictionary.common.save}
            </Button>
          </Flex>
        </Form>
      </Flex>
    </Drawer>
  );
}

export default UserProfileEditSheet;
