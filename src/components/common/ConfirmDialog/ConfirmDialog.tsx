
import { Modal, Button } from "antd";
import type { ReactNode } from "react";

import { dictionary } from "@/dictionaries";

import "./ConfirmDialog.css";

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  description: ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmDanger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  open,
  title = dictionary.common.confirm,
  description,
  confirmText = dictionary.common.confirm,
  cancelText = dictionary.common.cancel,
  confirmDanger = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      title={title}
      centered
      footer={null}
      closable={!loading}
      maskClosable={!loading}
      keyboard={!loading}
      onCancel={onCancel}
      className="confirm-dialog"
      width={360}
    >
      <div className="confirm-dialog__content">
        <div className="confirm-dialog__description">
          {description}
        </div>

        <div className="confirm-dialog__actions">
          <Button
            block
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </Button>

          <Button
            block
            type="primary"
            danger={confirmDanger}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
