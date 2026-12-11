
import { Card, Tag, Empty } from "antd";
import {
  SafetyCertificateOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  CloseCircleFilled,
} from "@ant-design/icons";

import type { TeacherDocument } from "@/features/teachers/types/teacher-public-profile.types";
import { dictionary } from "@/dictionaries";

import "./TeacherProfileDocuments.css";

interface TeacherProfileDocumentsProps {
  documents?: TeacherDocument[];
}

function TeacherProfileDocuments({
  documents = [],
}: TeacherProfileDocumentsProps) {
  const approvedCount = documents.filter(
    (document) => document.status === "approved"
  ).length;

  const allApproved =
    documents.length > 0 && approvedCount === documents.length;

  const statusConfig = {
    approved: {
      icon: <CheckCircleFilled />,
      label: dictionary.teacher.profile.documentApproved,
      className: "approved",
    },
    pending: {
      icon: <ClockCircleOutlined />,
      label: dictionary.teacher.profile.documentPending,
      className: "pending",
    },
    rejected: {
      icon: <CloseCircleFilled />,
      label: dictionary.teacher.profile.documentRejected,
      className: "rejected",
    },
  };

  return (
    <Card
      className="teacher-profile-documents"
      bordered={false}
    >
      <div className="teacher-profile-documents__header">
        <h3>{dictionary.teacher.profile.documentsTitle}</h3>

        {documents.length > 0 && (
          <Tag
            className={`teacher-profile-documents__verification ${
              allApproved ? "is-approved" : "is-pending"
            }`}
            icon={<SafetyCertificateOutlined />}
          >
            {allApproved
              ? dictionary.teacher.profile.documentsVerified
              : dictionary.teacher.profile.documentsUnderReview}
          </Tag>
        )}
      </div>

      {documents.length > 0 ? (
        <div className="teacher-profile-documents__list">
          {documents.map((document) => {
            const status = statusConfig[document.status];

            return (
              <div
                className="teacher-profile-documents__item"
                key={document.id}
              >
                <div className="teacher-profile-documents__icon">
                  <SafetyCertificateOutlined />
                </div>

                <div className="teacher-profile-documents__content">
                  <strong>{document.title}</strong>

                  <span>
                    {document.issuer}
                    {document.year && `، ${document.year}`}
                  </span>
                </div>

                <span
                  className={`teacher-profile-documents__status teacher-profile-documents__status--${status.className}`}
                  title={status.label}
                  aria-label={status.label}
                >
                  {status.icon}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={dictionary.teacher.profile.noDocuments}
        />
      )}
    </Card>
  );
}

export default TeacherProfileDocuments;
