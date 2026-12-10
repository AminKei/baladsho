
import { Spin } from "antd";

import { dictionary } from "@/dictionaries";

import "./LoadingState.css";

interface LoadingStateProps {
  tip?: string;
  fullPage?: boolean;
}

function LoadingState({
  tip = dictionary.common.loading,
  fullPage = false,
}: LoadingStateProps) {
  const className = [
    "loading-state",
    fullPage && "loading-state--full-page",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className} dir="rtl">
      <Spin size="large" tip={tip} />
    </div>
  );
}

export default LoadingState;
