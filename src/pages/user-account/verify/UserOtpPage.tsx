
import {
  Button,
  Card,
  Flex,
  Form,
  Input,
  Typography,
} from "antd";
import {
  ArrowRightOutlined,
  MessageOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./UserOtpPage.css";

const { Title, Text } = Typography;

interface OtpFormValues {
  otp: string;
}

interface LocationState {
  mobile?: string;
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
    // موقت: تأیید واقعی کد پس از آماده‌شدن API
    if (!/^\d{4}$/.test(otp)) return;

    navigate(ROUTES.USER_COMPLETE_PROFILE, {
      replace: true,
      state: { mobile },
    });
  };

  return (
    <section className="user-otp-page" dir="rtl">
      <Button
        type="text"
        className="user-otp-page__back"
        icon={<ArrowRightOutlined />}
        onClick={handleBack}
      >
        {dictionary.common.back}
      </Button>

      <Flex vertical align="center" className="user-otp-page__content">
        <div className="user-otp-page__icon">
          <MessageOutlined />
        </div>

        <Title level={4} className="user-otp-page__title">
          {dictionary.auth.otp}
        </Title>

        <Text className="user-otp-page__description">
          {dictionary.auth.enterOtp}
        </Text>

        {mobile && (
          <Flex align="center" gap={8} className="user-otp-page__mobile">
            <Text dir="ltr">{mobile}</Text>
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={handleBack}
            />
          </Flex>
        )}

        <Card className="user-otp-page__card" bordered={false}>
          <Form<OtpFormValues>
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              name="otp"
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
              <Input.OTP
                length={4}
                size="large"
                dir="ltr"
                autoFocus
              />
            </Form.Item>

            <Form.Item className="user-otp-page__submit">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
              >
                {dictionary.auth.verify}
              </Button>
            </Form.Item>
          </Form>

          <Button
            type="link"
            block
            className="user-otp-page__resend"
            disabled
          >
            {dictionary.auth.resendCode}
          </Button>
        </Card>
      </Flex>
    </section>
  );
}

export default UserOtpPage;
