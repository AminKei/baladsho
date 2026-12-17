import { Button, Typography } from "antd";

import "./TermsNavigation.css";

const { Text } = Typography;

interface TermsNavigationProps {
  activeSection: string;
  onSectionChange: (sectionId: string) => void;
}

const navigationItems = [
  { id: "general", label: "قوانین عمومی" },
  { id: "account", label: "حساب کاربری" },
  { id: "teachers", label: "قوانین مدرسان" },
  { id: "students", label: "قوانین هنرجویان" },
  { id: "content", label: "محتوا و مالکیت" },
  { id: "privacy", label: "حریم خصوصی" },
  { id: "violations", label: "تخلفات" },
  { id: "changes", label: "تغییر شرایط" },
];

function TermsNavigation({
  activeSection,
  onSectionChange,
}: TermsNavigationProps) {
  return (
    <section className="terms-navigation">
      <div className="terms-navigation__heading">
        <Text className="terms-navigation__title">فهرست مطالب</Text>

        <Text className="terms-navigation__description">
          برای دسترسی سریع، موضوع موردنظر را انتخاب کنید.
        </Text>
      </div>

      <div className="terms-navigation__items">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            className={`terms-navigation__item ${
              activeSection === item.id ? "terms-navigation__item--active" : ""
            }`}
            onClick={() => onSectionChange(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </section>
  );
}

export default TermsNavigation;
