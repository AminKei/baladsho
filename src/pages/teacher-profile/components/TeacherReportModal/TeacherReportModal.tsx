
import { useEffect, useState } from "react";
import { Button, Input, Radio, Typography } from "antd";
import { CloseOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeacherReportModal.css";

const { Text, Title } = Typography;
const { TextArea } = Input;

export type TeacherReportReason =
  | "incorrect-information"
  | "inappropriate-content"
  | "different-conditions"
  | "unwanted-contact"
  | "other";

export interface TeacherReportPayload {
  reason: TeacherReportReason;
  description: string;
}

interface TeacherReportModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: TeacherReportPayload) => void;
}

function TeacherReportModal({
  open,
  onClose,
  onSubmit,
}: TeacherReportModalProps) {
  const [reason, setReason] = useState<TeacherReportReason | undefined>();
  const [description, setDescription] = useState("");

  const reportReasons = [
    {
      value: "incorrect-information",
      label: dictionary.teacher.reportModal.incorrectInformation,
    },
    {
      value: "inappropriate-content",
      label: dictionary.teacher.reportModal.inappropriateContent,
    },
    {
      value: "different-conditions",
      label: dictionary.teacher.reportModal.differentConditions,
    },
    {
      value: "unwanted-contact",
      label: dictionary.teacher.reportModal.unwantedContact,
    },
    {
      value: "other",
      label: dictionary.teacher.reportModal.other,
    },
  ];

  useEffect(() => {
    if (open) {
      setReason(undefined);
      setDescription("");
    }
  }, [open]);

  const handleSubmit = () => {
    if (!reason) return;

    onSubmit({
      reason,
      description: description.trim(),
    });
  };

  if (!open) return null;

  return (
    <div
      className="teacher-report-modal__overlay"
      onClick={onClose}
    >
      <section
        className="teacher-report-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="teacher-report-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="teacher-report-modal__handle" />

        <div className="teacher-report-modal__header">
          <div className="teacher-report-modal__heading">
            <Title
              level={5}
              id="teacher-report-modal-title"
              className="teacher-report-modal__title"
            >
              {dictionary.teacher.reportModal.title}
            </Title>

            <Text className="teacher-report-modal__subtitle">
              {dictionary.teacher.reportModal.subtitle}
            </Text>
          </div>

          <button
            type="button"
            className="teacher-report-modal__close"
            onClick={onClose}
            aria-label={dictionary.teacher.reportModal.close}
          >
            <CloseOutlined />
          </button>
        </div>

        <div className="teacher-report-modal__content">
          <Radio.Group
            className="teacher-report-modal__reasons"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          >
            {reportReasons.map((item) => (
              <Radio
                key={item.value}
                value={item.value}
                className="teacher-report-modal__reason"
              >
                {item.label}
              </Radio>
            ))}
          </Radio.Group>

          <div className="teacher-report-modal__description">
            <div className="teacher-report-modal__description-header">
              <Text strong>
                {dictionary.teacher.reportModal.descriptionLabel}
              </Text>

              <Text className="teacher-report-modal__optional">
                {dictionary.teacher.reportModal.optional}
              </Text>
            </div>

            <TextArea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={500}
              showCount={false}
              placeholder={dictionary.teacher.reportModal.descriptionPlaceholder}
              className="teacher-report-modal__textarea"
              autoSize={false}
            />

            <Text className="teacher-report-modal__counter">
              {description.length.toLocaleString("fa-IR")}{" "}
              {dictionary.teacher.reportModal.characterCount}
            </Text>
          </div>
        </div>

        <div className="teacher-report-modal__footer">
          <Button
            type="primary"
            block
            disabled={!reason}
            onClick={handleSubmit}
            className="teacher-report-modal__submit"
          >
            {dictionary.teacher.reportModal.submit}
          </Button>

          <Button
            block
            onClick={onClose}
            className="teacher-report-modal__cancel"
          >
            {dictionary.teacher.reportModal.cancel}
          </Button>
        </div>
      </section>
    </div>
  );
}

export default TeacherReportModal;
