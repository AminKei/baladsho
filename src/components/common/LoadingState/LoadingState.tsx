import { Spin } from "antd";
import {dictionary} from "@/dictionaries";

import "./LoadingState.css";

interface LoadingStateProps {
  tip?: string;
  fullPage?: boolean;
}

function LoadingState({
  tip = dictionary.common.loading,
  fullPage = false,
}: LoadingStateProps) {
  return (
    <div
      className={`loading-state ${
        fullPage ? "loading-state--full-page" : ""
      }`}
    >
      <Spin size="large" tip={tip} />
    </div>
  );
}

export default LoadingState;