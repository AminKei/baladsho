
import { Typography } from "antd";
import {
  CompassOutlined,
  EnvironmentOutlined,
  InstagramOutlined,
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./HomeFooter.css";

const { Title, Paragraph, Text } = Typography;

function HomeFooter() {
  const content = dictionary.home.footer;

  const quickLinks = [
    { label: content.links.home, to: ROUTES.HOME },
    { label: content.links.categories, to: ROUTES.CATEGORIES },
    { label: content.links.search, to: ROUTES.SEARCH },
    { label: content.links.favorites, to: ROUTES.FAVORITES },
  ];

  const usefulLinks = [
    { label: content.links.support, to: ROUTES.SUPPORT },
    { label: content.links.terms, to: ROUTES.TERMS },
    { label: content.links.privacy, to: ROUTES.PRIVACY },
    { label: content.links.teacherRegister, to: ROUTES.TEACHER_REGISTER },
  ];

  return (
    <footer className="home-footer" dir="rtl">
      {/* معرفی برند */}
      <div className="home-footer__brand">
        <div className="home-footer__brand-heading">
          <div className="home-footer__logo">
            <CompassOutlined />
          </div>

          <div className="home-footer__brand-info">
            <Title level={5}>{dictionary.common.appName}</Title>
            <Text>{content.quickAccess}</Text>
          </div>
        </div>

        <Paragraph className="home-footer__description">
          {content.description}
        </Paragraph>
      </div>

      {/* لینک‌ها */}
      <div className="home-footer__links">
        <div className="home-footer__link-group">
          <Text strong>{content.quickAccess}</Text>

          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="home-footer__link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="home-footer__link-group">
          <Text strong>{content.usefulLinks}</Text>

          {usefulLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="home-footer__link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* اطلاعات تماس */}
      <div className="home-footer__contact">
        <a
          href="tel:+982191001234"
          className="home-footer__contact-item"
          dir="ltr"
        >
          <PhoneOutlined />
          <span>+98 21 9100 1234</span>
        </a>

        <a
          href="mailto:hello@baladsho.ir"
          className="home-footer__contact-item"
          dir="ltr"
        >
          <MailOutlined />
          <span>hello@baladsho.ir</span>
        </a>

        <div className="home-footer__contact-item">
          <EnvironmentOutlined />
          <span>تهران، خیابان ولیعصر، پلاک ۱۲۴۰</span>
        </div>
      </div>

      {/* پایین فوتر */}
      <div className="home-footer__bottom">
        <Text className="home-footer__copyright">
          © {new Date().getFullYear()} {content.copyright}
        </Text>

        <div className="home-footer__socials">
          <span className="home-footer__social-icon">
            <InstagramOutlined />
          </span>

          <span className="home-footer__social-icon">
            <LinkedinOutlined />
          </span>

          <span className="home-footer__social-icon">
            <CompassOutlined />
          </span>
        </div>
      </div>
    </footer>
  );
}

export default HomeFooter;
