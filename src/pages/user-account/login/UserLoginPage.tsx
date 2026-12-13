
import { Button, Card, Flex, Form, Input, Typography } from "antd";
import { ArrowRightOutlined, MobileOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./UserLoginPage.css";

const { Title, Text } = Typography;

interface LoginFormValues {
  mobile: string;
}

function UserLoginPage() {
  const navigate = useNavigate();

  const handleSubmit = ({ mobile }: LoginFormValues) => {
    navigate(ROUTES.USER_OTP, {
      state: { mobile },
    });
  };

  return (
    <section className="user-login-page" dir="rtl">
      <Button
        type="text"
        className="user-login-page__back"
        icon={<ArrowRightOutlined />}
        onClick={() => navigate(-1)}
      >
        {dictionary.common.back}
      </Button>

      <Flex vertical align="center" className="user-login-page__content">
        <div className="user-login-page__logo">
          <MobileOutlined />
        </div>

        <Title level={4} className="user-login-page__title">
          {dictionary.auth.login}
        </Title>

        <Text className="user-login-page__description">
          {dictionary.auth.enterMobile}
        </Text>

        <Card className="user-login-page__card" bordered={false}>
          <Form<LoginFormValues>
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              name="mobile"
              label={dictionary.auth.mobile}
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
                placeholder="09xxxxxxxxx"
                prefix={<MobileOutlined />}
                autoComplete="tel"
                dir="ltr"
              />
            </Form.Item>

            <Form.Item className="user-login-page__submit">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
              >
                {dictionary.auth.sendCode}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Flex>
    </section>
  );
}

export default UserLoginPage;
