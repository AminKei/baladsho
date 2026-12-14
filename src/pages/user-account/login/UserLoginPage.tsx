import { Button, Flex, Form, Input, Typography } from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CompassOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./UserLoginPage.css";

const { Title, Text, Link: AntLink } = Typography;

interface LoginFormValues {
  mobile: string;
}

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function UserLoginPage() {
  const navigate = useNavigate();

  const handleSubmit = ({ mobile }: LoginFormValues) => {
    navigate(ROUTES.USER_OTP, {
      state: { mobile: normalizeDigits(mobile) },
    });
  };

  return (
    <section className="user-login-page" dir="rtl">
      <header className="user-login-page__header">
        <Button
          type="text"
          className="user-login-page__back"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(-1)}
        />

        <Flex vertical gap={2}>
          <Text className="user-login-page__header-title">
            {dictionary.auth.login} یا {dictionary.auth.register}
          </Text>

          <Text className="user-login-page__header-description">
            با شماره موبایل، بدون رمز عبور
          </Text>
        </Flex>
      </header>

      <div className="user-login-page__content">
        <Flex vertical align="center" className="user-login-page__intro">
          <div className="user-login-page__logo">
            <CompassOutlined />
          </div>

          <Title level={4} className="user-login-page__title">
            خوش آمدی به {dictionary.common.appName}
          </Title>

          <Text className="user-login-page__description">
            برای ذخیره مدرس‌ها و مدیریت حساب، شماره موبایلت را وارد کن.
          </Text>
        </Flex>

        <Form<LoginFormValues>
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="user-login-page__form"
        >
          <Form.Item
            name="mobile"
            label={dictionary.auth.mobile}
            normalize={(value: string) => normalizeDigits(value)}
            rules={[
              {
                required: true,
                message: dictionary.auth.enterMobile,
              },
              {
                pattern: /^09\d{9}$/,
                message: dictionary.auth.enterMobile,
              },
            ]}
          >
            <Input
              size="large"
              inputMode="numeric"
              maxLength={11}
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              autoComplete="tel"
              dir="ltr"
              className="user-login-page__mobile-input"
            />
          </Form.Item>

          <Text className="user-login-page__helper">
            شماره شما نزد ما محفوظ است و برای دیگران نمایش داده نمی‌شود.
          </Text>

          <Form.Item className="user-login-page__submit">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              icon={<ArrowLeftOutlined />}
              iconPlacement="end"
            >
              {dictionary.auth.sendCode}
            </Button>
          </Form.Item>
        </Form>

        <Text className="user-login-page__terms">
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

export default UserLoginPage;
