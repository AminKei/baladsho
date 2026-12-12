
import type { ReactNode } from "react";
import { Empty, Flex, Typography } from "antd";

import { dictionary } from "@/dictionaries";

import "./EmptyState.css";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

const EmptyState = ({
  title = dictionary.common.emptyTitle,
  description = dictionary.common.emptyDescription,
  action,
}: EmptyStateProps) => {
  return (
    <Flex
      className="empty-state"
      vertical
      align="center"
      justify="center"
      dir="rtl"
    >
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <Flex vertical align="center" gap={1}>
            <Typography.Text
              strong
              style={{
                color: "var(--app-text)",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              {title}
            </Typography.Text>

            <Typography.Text
              style={{
                color: "var(--app-text-secondary)",
                fontSize: 12,
                textAlign: "center",
              }}
            >
              {description}
            </Typography.Text>
          </Flex>
        }
      >
        {action && (
          <Flex justify="center" style={{ marginTop: 16 }}>
            {action}
          </Flex>
        )}
      </Empty>
    </Flex>
  );
};

export default EmptyState;
