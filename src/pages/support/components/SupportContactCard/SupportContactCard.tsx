import { Typography } from "antd";
import {
  CustomerServiceOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

import "./SupportContactCard.css";

const { Text } = Typography;

function SupportContactCard() {
  const supportPhone = "۰۲۱-۹۱۰۰۱۲۳۴";
  const supportEmail = "support@baladsho.ir";

  return (
    <section className="support-contact">
      <div className="support-contact__decoration" />

      <div className="support-contact__icon">
        <CustomerServiceOutlined />
      </div>

      <div className="support-contact__content">
        <Text className="support-contact__title">
          هر سوالی داری، همین‌جا جواب می‌گیری
        </Text>

        <Text className="support-contact__description">
          تیم پشتیبانی بلدشو برای حساب هنرجویی و پنل مدرس، پاسخ‌گویی جداگانه
          انجام می‌دهد. معمولاً کمتر از ۴ ساعت کاری.
        </Text>
      </div>

      <div className="support-contact__actions">
        <a
          href={`mailto:${supportEmail}`}
          className="support-contact__action support-contact__action--email"
        >
          <span>{supportEmail}</span>
          <MailOutlined />
        </a>

        <a
          href={`tel:${supportPhone.replace(/[^\d+]/g, "")}`}
          className="support-contact__action support-contact__action--phone"
        >
          <span>{supportPhone}</span>
          <PhoneOutlined />
        </a>
      </div>
    </section>
  );
}

export default SupportContactCard;
