
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { Button } from "antd";
import type { ButtonProps } from "antd";

import "./AppButton.css";

interface AppButtonProps extends ButtonProps {
  children: ReactNode;
  nativeType?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
}

function AppButton({
  children,
  nativeType = "button",
  className = "",
  ...props
}: AppButtonProps) {
  return (
    <Button
      {...props}
      htmlType={nativeType}
      className={`app-button ${className}`.trim()}
    >
      {children}
    </Button>
  );
}

export default AppButton;
