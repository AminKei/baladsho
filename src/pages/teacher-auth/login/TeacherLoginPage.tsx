import { useState } from "react";
import { Button, Form, Input, Typography } from "antd";
import {
  ArrowRightOutlined,
  LockOutlined,
  PhoneOutlined,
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
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values: TeacherLoginFormValues) => {
    setLoading(true);

    const phoneNumber = normalizeDigits(values.phoneNumber);

    navigate(ROUTES.TEACHER_OTP, {
      state: { phoneNumber },
    });

    setLoading(false);
  };

  return (
    <div className="teacher-login">
      <button
        type="button"
        className="teacher-login__back"
        onClick={() => navigate(-1)}
        aria-label="بازگشت"
      >
        <ArrowRightOutlined />
      </button>

      <div className="teacher-login__content">
        <div className="teacher-login__icon">
          <ReadOutlined />
        </div>

        <Title level={2} className="teacher-login__title">
          ورود به حساب مدرس
        </Title>

        <Text className="teacher-login__description">
          برای ورود یا ثبت‌نام در بلدشو، شماره موبایل خود را وارد کنید.
        </Text>

        <Form
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="teacher-login__form"
        >
          <Form.Item
            label="شماره موبایل"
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
              placeholder="مثلاً 09123456789"
              prefix={<PhoneOutlined />}
              className="teacher-login__input"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            className="teacher-login__submit"
          >
            دریافت کد تأیید
          </Button>
        </Form>

        <div className="teacher-login__security">
          <LockOutlined />
          <Text>شماره موبایل شما فقط برای احراز هویت استفاده می‌شود.</Text>
        </div>
      </div>
    </div>
  );
}

export default TeacherLoginPage;
