
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./PageHeader.css";

const { Title, Text } = Typography;

interface PageHeaderProps {
  title: string;
  description?: string;
  showBack?: boolean;
  onBack?: () => void;
  action?: ReactNode;
}

function PageHeader({
  title,
  description,
  showBack = false,
  onBack,
  action,
}: PageHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    navigate(-1);
  };

  return (
    <div className="page-header" dir="rtl">
      <div className="page-header__main">
        {showBack && (
          <Button
            type="text"
            icon={<ArrowRightOutlined />}
            onClick={handleBack}
            aria-label={dictionary.common.back}
            className="page-header__back"
          />
        )}

        <div className="page-header__text">
          <Title level={4} className="page-header__title">
            {title}
          </Title>

          {description && (
            <Text className="page-header__description">
              {description}
            </Text>
          )}
        </div>
      </div>

      {action && (
        <div className="page-header__action">
          {action}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
