import type { ReactNode } from "react";

import { Button, Flex, Typography } from "antd";
import { RightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import "./SectionNavigationHeader.css";

const { Text } = Typography;

interface SectionNavigationHeaderProps {
  title: any;
  description?: any;
  className?: string;
  disabled?: boolean;
  icon?: ReactNode;
}

function SectionNavigationHeader({
  title,
  description,
  className = "",
  disabled = false,
  icon,
}: SectionNavigationHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (!disabled) {
      navigate(-1);
    }
  };

  return (
    <Flex
      align="center"
      gap={12}
      dir="rtl"
      className={`section-navigation-header ${className}`}
    >
      <Button
        type="text"
        icon={<RightOutlined />}
        className="section-navigation-header__back"
        onClick={handleBack}
        disabled={disabled}
        aria-label="بازگشت به صفحه قبل"
      />

      <Flex vertical gap={4} className="section-navigation-header__content">
        <Text className="section-navigation-header__title">{title}</Text>

        {description && (
          <Text className="section-navigation-header__description">
            {description}
          </Text>
        )}
      </Flex>

      {icon && (
        <Flex
          align="center"
          justify="center"
          className="section-navigation-header__icon"
        >
          {icon}
        </Flex>
      )}
    </Flex>
  );
}

export default SectionNavigationHeader;
