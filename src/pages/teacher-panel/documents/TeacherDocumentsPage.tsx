import { useState } from "react";

import {
  Button,
  Card,
  Flex,
  Popconfirm,
  Tag,
  Typography,
  Upload,
  message,
} from "antd";

import type { UploadFile, UploadProps } from "antd";

import {
  CheckCircleFilled,
  ClockCircleOutlined,
  DeleteOutlined,
  EyeOutlined,
  FileImageOutlined,
  FilePdfOutlined,
  UploadOutlined,
} from "@ant-design/icons";

import "./TeacherDocumentsPage.css";

const { Text } = Typography;

interface TeacherDocument {
  id: string;
  name: string;
  date: string;
  type: "pdf" | "image";
  status: "approved" | "pending" | "rejected";
  file?: UploadFile;
}

const initialDocuments: TeacherDocument[] = [
  {
    id: "1",
    name: "کارشناسی موسیقی",
    date: "دانشگاه هنر تهران · ۱۴۰۳",
    type: "pdf",
    status: "approved",
  },
  {
    id: "2",
    name: "مدرک بین‌المللی تئوری موسیقی ABRSM",
    date: "لندن · ۱۳۹۶",
    type: "image",
    status: "approved",
  },
];

function TeacherDocumentsPage() {
  const [documents, setDocuments] =
    useState<TeacherDocument[]>(initialDocuments);

  const handleUpload: UploadProps["beforeUpload"] = (file) => {
    const isAllowed =
      file.type === "application/pdf" || file.type.startsWith("image/");

    if (!isAllowed) {
      message.error("فقط فایل PDF یا تصویر قابل قبول است.");
      return Upload.LIST_IGNORE;
    }

    if (file.size / 1024 / 1024 > 5) {
      message.error("حجم فایل نباید بیشتر از ۵ مگابایت باشد.");
      return Upload.LIST_IGNORE;
    }

    const newDocument: TeacherDocument = {
      id: `${Date.now()}`,
      name: file.name,
      date: "در انتظار بررسی",
      type: file.type === "application/pdf" ? "pdf" : "image",
      status: "pending",
      file: {
        uid: file.uid,
        name: file.name,
        status: "done",
        originFileObj: file,
      },
    };

    setDocuments((current) => [...current, newDocument]);

    message.success("مدرک به فهرست اضافه شد.");

    return false;
  };

  const handleDelete = (id: string) => {
    setDocuments((current) => current.filter((document) => document.id !== id));

    message.success("مدرک از فهرست حذف شد.");
  };

  const handlePreview = (document: TeacherDocument) => {
    const file = document.file?.originFileObj as File | undefined;

    if (!file) {
      message.warning("فایل اصلی این مدرک در دسترس نیست.");
      return;
    }

    const url = URL.createObjectURL(file);
    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const statusLabels = {
    approved: "تأییدشده",
    pending: "در حال بررسی",
    rejected: "ردشده",
  } as const;

  return (
    <div className="teacher-documents-page">
      <section className="teacher-documents-page__documents">
        <div className="teacher-documents-page__documents-list">
          {documents.length > 0 ? (
            documents.map((document) => (
              <Card key={document.id} className="teacher-document-card">
                <div className="teacher-document-card__main">
                  <div className="teacher-document-card__icon">
                    {document.type === "pdf" ? (
                      <FilePdfOutlined />
                    ) : (
                      <FileImageOutlined />
                    )}
                  </div>

                  <div className="teacher-document-card__info">
                    <Text strong>{document.name}</Text>
                    <Text type="secondary">{document.date}</Text>
                  </div>

                  <Tag
                    className={`teacher-document-card__status teacher-document-card__status--${document.status}`}
                  >
                    {statusLabels[document.status]}

                    {document.status === "approved" && <CheckCircleFilled />}

                    {document.status === "pending" && <ClockCircleOutlined />}
                  </Tag>
                </div>

                <div className="teacher-document-card__actions">
                  {document.file?.originFileObj && (
                    <Button
                      type="text"
                      size="small"
                      icon={<EyeOutlined />}
                      onClick={() => handlePreview(document)}
                    >
                      مشاهده
                    </Button>
                  )}

                  <Popconfirm
                    title="حذف مدرک"
                    description="آیا از حذف این مدرک اطمینان دارید؟"
                    okText="بله، حذف شود"
                    cancelText="انصراف"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => handleDelete(document.id)}
                  >
                    <Button
                      type="text"
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                    >
                      حذف
                    </Button>
                  </Popconfirm>
                </div>
              </Card>
            ))
          ) : (
            <Card className="teacher-documents-page__empty">
              <Flex vertical align="center" gap={8}>
                <FilePdfOutlined />
                <Text type="secondary">هنوز مدرکی اضافه نکرده‌اید.</Text>
              </Flex>
            </Card>
          )}
        </div>

        <Upload
          accept=".pdf,image/*"
          multiple
          showUploadList={false}
          beforeUpload={handleUpload}
          className="teacher-documents-page__upload"
        >
          <div className="teacher-documents-page__upload-content">
            <UploadOutlined />
            <Text>افزودن مدرک جدید</Text>
          </div>
        </Upload>
      </section>
    </div>
  );
}

export default TeacherDocumentsPage;
