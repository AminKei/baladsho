
import type { ReactNode } from "react";
import { Empty } from "antd";

import { dictionary } from "@/dictionaries";

import "./EmptyState.css";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

function EmptyState({
  title = dictionary.common.emptyTitle,
  description = dictionary.common.emptyDescription,
  action,
}: EmptyStateProps) {
  return (
    <div className="empty-state" dir="rtl">
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div className="empty-state__text">
            <strong>{title}</strong>
            <span>{description}</span>
          </div>
        }
      >
        {action && (
          <div className="empty-state__action">
            {action}
          </div>
        )}
      </Empty>
    </div>
  );
}

export default EmptyState;
