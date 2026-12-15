import { useState } from "react";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Radio,
  Steps,
  Typography,
  Upload,
  message,
} from "antd";
import type { UploadFile, UploadProps } from "antd";
import {
  ArrowRightOutlined,
  FileAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";
import "./TeacherRegisterPage.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

interface TeacherRegisterValues {
  firstName: string;
  lastName: string;
  introduction: string;
  experience: string;
  category: string;
  subSkill: string;
  documents: UploadFile[];
  teachingMode: "online" | "in-person";
  city?: string;
  institute?: string;
  acceptedRules: boolean;
}

interface TeacherRegisterLocationState {
  phoneNumber?: string;
}

const steps = [
  { title: "اطلاعات شخصی" },
  { title: "معرفی مدرس" },
  { title: "مدارک" },
  { title: "نحوه تدریس" },
  { title: "تأیید نهایی" },
];

const stepFields: (keyof TeacherRegisterValues)[][] = [
  ["firstName", "lastName"],
  ["introduction", "experience", "category", "subSkill"],
  ["documents"],
  ["teachingMode", "city", "institute"],
  ["acceptedRules"],
];

const normalizeUploadEvent: UploadProps["onChange"] = () => {};

function TeacherRegisterPage() {
  const [form] = Form.useForm<TeacherRegisterValues>();
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useTeacherAuth();
  const state = location.state as TeacherRegisterLocationState | null;
  const phoneNumber = state?.phoneNumber ?? "";

  const teachingMode = Form.useWatch("teachingMode", form);

  const handleNext = async () => {
    try {
      await form.validateFields(stepFields[currentStep]);
      setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
    } catch {
      // خطاهای اعتبارسنجی در خود فرم نمایش داده می‌شوند.
    }
  };

  const handlePrevious = () => {
    setCurrentStep((step) => Math.max(step - 1, 0));
  };
  const handleFinish = async (values: TeacherRegisterValues) => {
    setSubmitting(true);

    try {
      // ایجاد نشست آزمایشی تا زمان آماده‌شدن بک‌اند
      login({
        accessToken: `mock-teacher-token-${Date.now()}`,
      });

      console.log("Teacher registration form:", {
        ...values,
        phoneNumber,
      });

      message.success("ثبت درخواست مدرس با موفقیت انجام شد.");

      navigate(ROUTES.TEACHER_DASHBOARD, {
        replace: true,
      });
    } catch {
      message.error("ثبت درخواست با مشکل مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <div className="teacher-register__section-icon">
              <UserOutlined />
            </div>

            <Title level={4}>اطلاعات شخصی</Title>
            <Text className="teacher-register__hint">
              اطلاعات اولیه خود را وارد کنید.
            </Text>

            <div className="teacher-register__fields">
              <Form.Item
                name="firstName"
                label="نام"
                rules={[{ required: true, message: "نام را وارد کنید." }]}
              >
                <Input size="large" placeholder="نام شما" />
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
                <Input size="large" placeholder="نام خانوادگی شما" />
              </Form.Item>

              <div className="teacher-register__phone">
                <Text type="secondary">شماره موبایل</Text>
                <Text dir="ltr">{phoneNumber || "ثبت نشده"}</Text>
              </div>
            </div>
          </>
        );

      case 1:
        return (
          <>
            <Title level={4}>معرفی و سوابق تدریس</Title>
            <Text className="teacher-register__hint">
              اطلاعاتی بنویسید تا هنرجویان با تخصص و تجربه شما آشنا شوند.
            </Text>

            <Form.Item
              name="introduction"
              label="معرفی کوتاه"
              rules={[
                { required: true, message: "متن معرفی را وارد کنید." },
                { min: 20, message: "معرفی باید حداقل ۲۰ کاراکتر باشد." },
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
              rules={[{ required: true, message: "سوابق خود را وارد کنید." }]}
            >
              <TextArea
                rows={3}
                maxLength={700}
                showCount
                placeholder="تجربه‌ها و سوابق آموزشی شما..."
              />
            </Form.Item>

            <Form.Item
              name="category"
              label="دسته‌بندی اصلی"
              rules={[{ required: true, message: "دسته‌بندی را وارد کنید." }]}
            >
              <Input size="large" placeholder="مثلاً برنامه‌نویسی" />
            </Form.Item>

            <Form.Item
              name="subSkill"
              label="مهارت تخصصی"
              rules={[{ required: true, message: "مهارت تخصصی را وارد کنید." }]}
            >
              <Input size="large" placeholder="مثلاً Docker" />
            </Form.Item>
          </>
        );

      case 2:
        return (
          <>
            <div className="teacher-register__section-icon">
              <FileAddOutlined />
            </div>

            <Title level={4}>مدارک و مستندات</Title>
            <Text className="teacher-register__hint">
              در صورت نیاز، مدارک مرتبط با تخصص یا سوابق خود را بارگذاری کنید.
            </Text>

            <Form.Item
              name="documents"
              label="انتخاب مدارک"
              valuePropName="fileList"
              getValueFromEvent={(event) => event?.fileList as UploadFile[]}
            >
              <Upload
                beforeUpload={() => false}
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                maxCount={5}
                listType="text"
              >
                <Button icon={<FileAddOutlined />} block size="large">
                  انتخاب فایل
                </Button>
              </Upload>
            </Form.Item>

            <Text className="teacher-register__upload-hint">
              فرمت‌های مجاز: PDF و تصویر. حداکثر ۵ فایل.
            </Text>
          </>
        );

      case 3:
        return (
          <>
            <Title level={4}>نحوه برگزاری کلاس</Title>
            <Text className="teacher-register__hint">
              مشخص کنید کلاس‌های خود را به چه روشی برگزار می‌کنید.
            </Text>

            <Form.Item
              name="teachingMode"
              rules={[
                { required: true, message: "نحوه تدریس را انتخاب کنید." },
              ]}
            >
              <Radio.Group className="teacher-register__mode-options">
                <Radio value="online">آنلاین</Radio>
                <Radio value="in-person">حضوری</Radio>
              </Radio.Group>
            </Form.Item>

            {teachingMode === "in-person" && (
              <>
                <Form.Item
                  name="city"
                  label="شهر محل تدریس"
                  rules={[{ required: true, message: "شهر را وارد کنید." }]}
                >
                  <Input size="large" placeholder="نام شهر" />
                </Form.Item>

                <Form.Item name="institute" label="نام مؤسسه (اختیاری)">
                  <Input size="large" placeholder="نام آموزشگاه یا مؤسسه" />
                </Form.Item>
              </>
            )}
          </>
        );

      case 4:
        return (
          <>
            <Title level={4}>بررسی و تأیید نهایی</Title>
            <Text className="teacher-register__hint">
              قبل از ثبت درخواست، قوانین فعالیت مدرسین را مطالعه و تأیید کنید.
            </Text>

            <div className="teacher-register__rules">
              <Text strong>قوانین فعالیت مدرسین</Text>
              <Text>اطلاعات واردشده باید صحیح و متعلق به خود شما باشد.</Text>
              <Text>
                مسئولیت محتوای آموزشی و نحوه ارائه کلاس‌ها بر عهده مدرس است.
              </Text>
              <Text>
                درخواست ثبت‌نام پس از بررسی و تأیید مدیریت قابل نهایی‌شدن است.
              </Text>
            </div>

            <Form.Item
              name="acceptedRules"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error("برای ادامه باید قوانین را تأیید کنید."),
                        ),
                },
              ]}
            >
              <Checkbox>قوانین و مقررات فعالیت در بلدشو را می‌پذیرم.</Checkbox>
            </Form.Item>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="teacher-register">
      <button
        type="button"
        className="teacher-register__back"
        onClick={() =>
          currentStep > 0 ? handlePrevious() : navigate(ROUTES.TEACHER_LOGIN)
        }
        aria-label="بازگشت"
      >
        <ArrowRightOutlined />
      </button>

      <div className="teacher-register__header">
        <Title level={3}>تکمیل پروفایل مدرس</Title>
        <Text type="secondary">
          برای شروع فعالیت در بلدشو، اطلاعات خود را تکمیل کنید.
        </Text>
      </div>

      <Steps
        current={currentStep}
        size="small"
        responsive={false}
        className="teacher-register__steps"
        items={steps}
      />

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        className="teacher-register__form"
        initialValues={{
          teachingMode: "online",
          documents: [],
          acceptedRules: false,
        }}
      >
        <div className="teacher-register__step-content">
          {renderStepContent()}
        </div>

        <div className="teacher-register__actions">
          {currentStep > 0 && (
            <Button size="large" onClick={handlePrevious}>
              مرحله قبل
            </Button>
          )}

          {currentStep < steps.length - 1 ? (
            <Button
              type="primary"
              size="large"
              onClick={handleNext}
              className="teacher-register__next"
            >
              ادامه
            </Button>
          ) : (
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={submitting}
              className="teacher-register__next"
            >
              ثبت درخواست
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
}

export default TeacherRegisterPage;
