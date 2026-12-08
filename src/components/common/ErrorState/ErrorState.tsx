import { Result, Button } from "antd";
import {dictionary} from "@/dictionaries";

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
    <div className="error-state">
      <Result
        status="error"
        title={title}
        subTitle={description}
        extra={
          onRetry ? (
            <Button type="primary" onClick={onRetry}>
              {dictionary.common.retry}
            </Button>
          ) : undefined
        }
      />
    </div>
  );
}

export default ErrorState;