import { useState } from "react";
import { Button, Form, Input, Typography } from "antd";
import {
  ArrowRightOutlined,
  ArrowLeftOutlined,
  ReadOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TeacherLoginPage.css";

const { Title, Text } = Typography;

interface TeacherLoginFormValues {
  phoneNumber: string;
}

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function TeacherLoginPage() {
  const navigate = useNavigate();
  const [form] = Form.useForm<TeacherLoginFormValues>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values: TeacherLoginFormValues) => {
    setLoading(true);

    const phoneNumber = normalizeDigits(values.phoneNumber);

    navigate(ROUTES.TEACHER_OTP, {
      state: { phoneNumber },
    });
  };

  // const handleRegister = async () => {
  //   try {
  //     const values = await form.validateFields();
  //     handleSubmit(values);
  //   } catch {
  //     // خطاهای اعتبارسنجی در فرم نمایش داده می‌شوند.
  //   }
  // };

  return (
    <div className="teacher-login">
      <header className="teacher-login__header">
        <button
          type="button"
          className="teacher-login__back"
          onClick={() => navigate(-1)}
          aria-label="بازگشت"
        >
          <ArrowRightOutlined />
        </button>

        <div className="teacher-login__header-info">
          <Text strong>ورود یا ثبت نام مدرسین</Text>
          <Text>مخصوص مدرسین تاییدشده بلدشو</Text>
        </div>
      </header>

      <main className="teacher-login__content">
        <div className="teacher-login__intro">
          <div className="teacher-login__icon">
            <ReadOutlined />
          </div>

          <Title level={3} className="teacher-login__title">
            ورود یا ثبت نام مدرسین{" "}
          </Title>

          <Text className="teacher-login__description">
            این مسیر مخصوص مدرسین است و با حساب کاربری هنرجویان کاملاً جداست.
          </Text>
        </div>

        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="teacher-login__form"
        >
          <Form.Item
            label="شماره موبایل مدرس"
            name="phoneNumber"
            rules={[
              {
                required: true,
                message: "شماره موبایل را وارد کنید.",
              },
              {
                validator: (_, value: string) => {
                  const normalized = normalizeDigits(value || "");

                  if (!normalized || /^09\d{9}$/.test(normalized)) {
                    return Promise.resolve();
                  }

                  return Promise.reject(new Error("شماره موبایل معتبر نیست."));
                },
              },
            ]}
            getValueFromEvent={(event) =>
              normalizeDigits(event.target.value)
                .replace(/\D/g, "")
                .slice(0, 11)
            }
          >
            <Input
              size="large"
              inputMode="numeric"
              maxLength={11}
              placeholder="09123456789"
              className="teacher-login__input"
              dir="ltr"
            />
          </Form.Item>

          <Text className="teacher-login__phone-hint">
            شماره آزمایشی تست: ۰۹۱۲۱۲۳۴۵۶۷ — کد ۱۲۳۴
          </Text>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            className="teacher-login__submit"
          >
            دریافت کد ورود
            <ArrowLeftOutlined />
          </Button>
        </Form>

        <div className="teacher-login__user-link">
          <Text>مدرس نیستید؟</Text>
          <button type="button" onClick={() => navigate(ROUTES.USER_LOGIN)}>
            ورود به حساب کاربری
          </button>
        </div>
      </main>
    </div>
  );
}

export default TeacherLoginPage;
