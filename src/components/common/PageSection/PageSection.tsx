
import type { ReactNode } from "react";
import { Typography } from "antd";

import "./PageSection.css";

const { Title, Text } = Typography;

interface PageSectionProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

function PageSection({
  title,
  description,
  action,
  children,
  className = "",
}: PageSectionProps) {
  const hasHeader = title || description || action;

  return (
    <section className={`page-section ${className}`} dir="rtl">
      {hasHeader && (
        <div className="page-section__header">
          <div className="page-section__heading">
            {title && (
              <Title level={5} className="page-section__title">
                {title}
              </Title>
            )}

            {description && (
              <Text className="page-section__description">
                {description}
              </Text>
            )}
          </div>

          {action && (
            <div className="page-section__action">
              {action}
            </div>
          )}
        </div>
      )}

      <div className="page-section__content">
        {children}
      </div>
    </section>
  );
}

export default PageSection;
