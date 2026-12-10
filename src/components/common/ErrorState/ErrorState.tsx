
import { Result, Button } from "antd";

import { dictionary } from "@/dictionaries";

import "./ErrorState.css";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

function ErrorState({
  title = dictionary.common.error,
  description = dictionary.common.errorDescription,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="error-state" dir="rtl">
      <Result
        status="error"
        title={title}
        subTitle={description}
        extra={
          onRetry && (
            <Button
              type="primary"
              onClick={onRetry}
              className="error-state__retry"
            >
              {dictionary.common.retry}
            </Button>
          )
        }
      />
    </div>
  );
}

export default ErrorState;
