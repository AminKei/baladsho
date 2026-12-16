
import type { ReactNode } from "react";
import { Modal } from "antd";
import type { ModalProps } from "antd";

import "./AppModal.css";

interface AppModalProps extends ModalProps {
  children: ReactNode;
}

function AppModal({
  children,
  className = "",
  centered = true,
  ...props
}: AppModalProps) {
  return (
    <Modal
      {...props}
      centered={centered}
      className={`app-modal ${className}`.trim()}
      width={400}
    >
      {children}
    </Modal>
  );
}

export default AppModal;
