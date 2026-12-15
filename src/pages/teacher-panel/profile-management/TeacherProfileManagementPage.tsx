
import { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Form,
  Input,
  Radio,
  Space,
  Typography,
  Upload,
  message,
} from "antd";
import type { UploadFile } from "antd";
import {
  ArrowRightOutlined,
  CameraOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TeacherProfileManagementPage.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

interface TeacherProfileFormValues {
  firstName: string;
  lastName: string;
  introduction: string;
  experience: string;
  category: string;
  subSkill: string;
  teachingMode: "online" | "in-person";
  city?: string;
  institute?: string;
}

function TeacherProfileManagementPage() {
  const [form] = Form.useForm<TeacherProfileFormValues>();
  const [avatarFile, setAvatarFile] = useState<UploadFile[]>([]);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const teachingMode = Form.useWatch("teachingMode", form);

  const handleSave = async (values: TeacherProfileFormValues) => {
    setSaving(true);

    // اتصال به API و ذخیره اطلاعات در مرحله بک‌اند انجام می‌شود.
    console.log("Teacher profile:", values, avatarFile);

    message.success("اطلاعات فرم آماده ذخیره است.");
    setSaving(false);
  };

  return (
    <div className="teacher-profile-management">
      <div className="teacher-profile-management__header">
        <Button
          type="text"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(ROUTES.TEACHER_DASHBOARD)}
        />

        <div>
          <Title level={3}>مدیریت پروفایل</Title>
          <Text type="secondary">
            اطلاعات و مشخصات حرفه‌ای خود را ویرایش کنید.
          </Text>
        </div>
      </div>

      <Card className="teacher-profile-management__avatar-card">
        <div className="teacher-profile-management__avatar-content">
          <Avatar
            size={76}
            icon={<UserOutlined />}
            className="teacher-profile-management__avatar"
          />

          <div className="teacher-profile-management__avatar-info">
            <Text strong>تصویر پروفایل</Text>
            <Text type="secondary">
              تصویر مناسبی برای پروفایل خود انتخاب کنید.
            </Text>

            <Upload
              accept="image/*"
              maxCount={1}
              fileList={avatarFile}
              beforeUpload={() => false}
              onChange={({ fileList }) => setAvatarFile(fileList)}
              showUploadList={false}
            >
              <Button
                size="small"
                icon={<CameraOutlined />}
                className="teacher-profile-management__upload-button"
              >
                انتخاب تصویر
              </Button>
            </Upload>
          </div>
        </div>
      </Card>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleSave}
        initialValues={{
          teachingMode: "online",
        }}
      >
        <Card className="teacher-profile-management__card">
          <Title level={5}>اطلاعات شخصی</Title>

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
              { required: true, message: "نام خانوادگی را وارد کنید." },
            ]}
          >
            <Input size="large" placeholder="نام خانوادگی" />
          </Form.Item>
        </Card>

        <Card className="teacher-profile-management__card">
          <Title level={5}>معرفی و سوابق</Title>

          <Form.Item
            name="introduction"
            label="معرفی مدرس"
            rules={[
              { required: true, message: "معرفی خود را وارد کنید." },
            ]}
          >
            <TextArea
              rows={4}
              maxLength={700}
              showCount
              placeholder="درباره خود و روش تدریستان بنویسید..."
            />
          </Form.Item>

          <Form.Item
            name="experience"
            label="سوابق و تجربه تدریس"
            rules={[
              { required: true, message: "سوابق خود را وارد کنید." },
            ]}
          >
            <TextArea
              rows={4}
              maxLength={700}
              showCount
              placeholder="سوابق آموزشی و تجربه تدریس..."
            />
          </Form.Item>
        </Card>

        <Card className="teacher-profile-management__card">
          <Title level={5}>تخصص و مهارت</Title>

          <Form.Item
            name="category"
            label="دسته‌بندی اصلی"
            rules={[
              { required: true, message: "دسته‌بندی را وارد کنید." },
            ]}
          >
            <Input size="large" placeholder="مثلاً برنامه‌نویسی" />
          </Form.Item>

          <Form.Item
            name="subSkill"
            label="مهارت تخصصی"
            rules={[
              { required: true, message: "مهارت را وارد کنید." },
            ]}
          >
            <Input size="large" placeholder="مثلاً Docker" />
          </Form.Item>
        </Card>

        <Card className="teacher-profile-management__card">
          <Title level={5}>نحوه تدریس</Title>

          <Form.Item
            name="teachingMode"
            label="شیوه برگزاری کلاس"
            rules={[
              { required: true, message: "شیوه تدریس را انتخاب کنید." },
            ]}
          >
            <Radio.Group className="teacher-profile-management__radio">
              <Radio value="online">آنلاین</Radio>
              <Radio value="in-person">حضوری</Radio>
            </Radio.Group>
          </Form.Item>

          {teachingMode === "in-person" && (
            <>
              <Form.Item
                name="city"
                label="شهر محل تدریس"
                rules={[
                  { required: true, message: "شهر را وارد کنید." },
                ]}
              >
                <Input size="large" placeholder="نام شهر" />
              </Form.Item>

              <Form.Item
                name="institute"
                label="نام مؤسسه"
              >
                <Input size="large" placeholder="نام آموزشگاه یا مؤسسه" />
              </Form.Item>
            </>
          )}
        </Card>

        <Space
          direction="vertical"
          className="teacher-profile-management__actions"
        >
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={saving}
          >
            ذخیره تغییرات
          </Button>

          <Button
            size="large"
            block
            onClick={() => navigate(ROUTES.TEACHER_DASHBOARD)}
          >
            انصراف
          </Button>
        </Space>
      </Form>
    </div>
  );
}

export default TeacherProfileManagementPage;
