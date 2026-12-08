import type { ReactNode } from "react";
import { Button, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import "./PageHeader.css";
import { useNavigate } from "react-router-dom";
import {dictionary} from "@/dictionaries";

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
    <div className="page-header">
      <div className="page-header__main">
        {showBack && (
          <Button
            type="text"
            icon={<ArrowRightOutlined />}
            onClick={handleBack}
            onClick={onBack}
            aria-label="بازگشت"
            className="page-header__back"
            aria-label={dictionary.common.back}
          />
        )}

        <div className="page-header__text">
          <Title level={4} className="page-header__title">
            {title}
          </Title>

          {description && (
            <Text type="secondary" className="page-header__description">
              {description}
            </Text>
          )}
        </div>
      </div>

      {action && <div className="page-header__action">{action}</div>}
    </div>
  );
}

export default PageHeader;
