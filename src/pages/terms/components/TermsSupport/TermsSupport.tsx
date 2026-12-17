import { Button, Typography } from "antd";
import {
  CustomerServiceOutlined,
  LeftOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TermsSupport.css";

const { Text } = Typography;

function TermsSupport() {
  const navigate = useNavigate();

  return (
    <section className="terms-support">
      <div className="terms-support__icon">
        <CustomerServiceOutlined />
      </div>

      <div className="terms-support__content">
        <Text className="terms-support__title">
          درباره شرایط استفاده سوالی دارید؟
        </Text>

        <Text className="terms-support__description">
          اگر درباره قوانین و شرایط استفاده از بلدشو ابهامی دارید، تیم پشتیبانی
          آماده پاسخ‌گویی به شماست.
        </Text>
      </div>

      <Button
        className="terms-support__button"
        icon={<MailOutlined />}
        onClick={() => navigate(ROUTES.SUPPORT)}
      >
        ارتباط با پشتیبانی
        <LeftOutlined />
      </Button>
    </section>
  );
}

export default TermsSupport;
