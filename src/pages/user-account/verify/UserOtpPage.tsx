import { Button, Flex, Form, Input, Typography } from "antd";

import {
  ArrowRightOutlined,
  CompassOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import { useLocation, useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./UserOtpPage.css";

const { Title, Text, Link: AntLink } = Typography;

interface OtpFormValues {
  otp: string;
}

interface LocationState {
  mobile?: string;
}

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function UserOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const mobile = state?.mobile;

  const handleBack = () => {
    navigate(ROUTES.USER_LOGIN, {
      state: { mobile },
    });
  };

  const handleSubmit = ({ otp }: OtpFormValues) => {
    const normalizedOtp = normalizeDigits(otp);

    // موقت: تأیید واقعی کد پس از آماده‌شدن API
    if (!/^\d{4}$/.test(normalizedOtp)) return;

    navigate(ROUTES.USER_COMPLETE_PROFILE, {
      replace: true,
      state: { mobile },
    });
  };

  return (
    <section className="user-otp-page" dir="rtl">
      <header className="user-otp-page__header">
        <Button
          type="text"
          className="user-otp-page__back"
          icon={<ArrowRightOutlined />}
          onClick={handleBack}
        />

        <Flex vertical gap={2}>
          <Text className="user-otp-page__header-title">
            {dictionary.auth.login} یا {dictionary.auth.register}
          </Text>

          <Text className="user-otp-page__header-description">
            با شماره موبایل، بدون رمز عبور
          </Text>
        </Flex>
      </header>

      <div className="user-otp-page__content">
        <Flex vertical align="center" className="user-otp-page__intro">
          <div className="user-otp-page__icon">
            <CompassOutlined />
          </div>

          <Title level={4} className="user-otp-page__title">
            {dictionary.auth.otp}
          </Title>

          <Text className="user-otp-page__description">
            {dictionary.auth.enterOtp}
            {mobile && (
              <>
                {" "}
                <Text className="user-otp-page__mobile" dir="ltr">
                  {mobile}
                </Text>
              </>
            )}
          </Text>
        </Flex>

        <Form<OtpFormValues>
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          className="user-otp-page__form"
        >
          <Form.Item
            name="otp"
            normalize={(value: string) => normalizeDigits(value)}
            rules={[
              {
                required: true,
                message: dictionary.auth.enterOtp,
              },
              {
                pattern: /^\d{4}$/,
                message: dictionary.auth.enterOtp,
              },
            ]}
          >
            <Input.OTP length={4} size="large" dir="ltr" autoFocus />
          </Form.Item>

          <Form.Item className="user-otp-page__submit">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              icon={<SafetyCertificateOutlined />}
            >
              {dictionary.auth.verify}
            </Button>
          </Form.Item>
        </Form>

        <Flex
          justify="space-between"
          align="center"
          className="user-otp-page__actions"
        >
          <Button type="link" disabled className="user-otp-page__resend">
            {dictionary.auth.resendCode}
          </Button>

          <Button
            type="link"
            className="user-otp-page__edit"
            onClick={handleBack}
          >
            ویرایش شماره
          </Button>
        </Flex>

        <Text className="user-otp-page__terms">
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

export default UserOtpPage;
