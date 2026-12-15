
import { useState } from "react";
import {
  Button,
  Card,
  Flex,
  Tag,
  Typography,
  Upload,
  Empty,
  message,
} from "antd";
import type { UploadFile, UploadProps } from "antd";
import {
  ArrowRightOutlined,
  FilePdfOutlined,
  FileImageOutlined,
  InboxOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TeacherDocumentsPage.css";

const { Title, Text } = Typography;
const { Dragger } = Upload;

interface TeacherDocument {
  id: string;
  name: string;
  type: "pdf" | "image";
  size: string;
  status: "approved" | "pending" | "rejected";
  file?: UploadFile;
}

const initialDocuments: TeacherDocument[] = [
  {
    id: "1",
    name: "مدرک تحصیلی",
    type: "pdf",
    size: "۱.۲ مگابایت",
    status: "approved",
  },
  {
    id: "2",
    name: "گواهی دوره تخصصی",
    type: "image",
    size: "۸۵۰ کیلوبایت",
    status: "pending",
  },
];

function TeacherDocumentsPage() {
  const navigate = useNavigate();
  const [documents, setDocuments] =
    useState<TeacherDocument[]>(initialDocuments);

  const handleUpload: UploadProps["beforeUpload"] = (file) => {
    const isAllowed =
      file.type === "application/pdf" || file.type.startsWith("image/");

    if (!isAllowed) {
      message.error("فقط فایل PDF یا تصویر قابل قبول است.");
      return Upload.LIST_IGNORE;
    }

    const isSmallEnough = file.size / 1024 / 1024 <= 5;

    if (!isSmallEnough) {
      message.error("حجم فایل نباید بیشتر از ۵ مگابایت باشد.");
      return Upload.LIST_IGNORE;
    }

    const newDocument: TeacherDocument = {
      id: `${Date.now()}`,
      name: file.name,
      type: file.type === "application/pdf" ? "pdf" : "image",
      size: `${(file.size / 1024 / 1024).toFixed(2)} مگابایت`,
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
    setDocuments((current) =>
      current.filter((document) => document.id !== id),
    );
    message.success("مدرک از فهرست حذف شد.");
  };

  const statusLabels = {
    approved: { label: "تأیید شده", color: "success" },
    pending: { label: "در انتظار بررسی", color: "warning" },
    rejected: { label: "رد شده", color: "error" },
  } as const;

  return (
    <div className="teacher-documents-page">
      <Flex align="center" gap={12} className="teacher-documents-page__header">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(ROUTES.TEACHER_DASHBOARD)}
        />

        <div>
          <Title level={4}>مدارک و گواهی‌ها</Title>
          <Text type="secondary">
            مدارک مرتبط با سوابق تحصیلی و تخصصی خود را مدیریت کنید.
          </Text>
        </div>
      </Flex>

      <Card className="teacher-documents-page__info" bordered={false}>
        <Flex align="center" gap={12}>
          <div className="teacher-documents-page__info-icon">
            <FilePdfOutlined />
          </div>
          <div>
            <Text strong>مدارک قابل قبول</Text>
            <Text type="secondary" className="teacher-documents-page__info-text">
              فایل PDF یا تصویر با حداکثر حجم ۵ مگابایت
            </Text>
          </div>
        </Flex>
      </Card>

      <div className="teacher-documents-page__section">
        <Title level={5}>افزودن مدرک جدید</Title>

        <Dragger
          className="teacher-documents-page__uploader"
          multiple
          accept=".pdf,image/*"
          showUploadList={false}
          beforeUpload={handleUpload}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <Text strong>فایل خود را انتخاب کنید</Text>
          <Text type="secondary">
            یا آن را به این قسمت بکشید
          </Text>
          <Button icon={<UploadOutlined />} type="primary" size="small">
            انتخاب فایل
          </Button>
        </Dragger>
      </div>

      <div className="teacher-documents-page__section">
        <Flex align="center" justify="space-between">
          <Title level={5}>مدارک ثبت‌شده</Title>
          <Text type="secondary">{documents.length} مدرک</Text>
        </Flex>

        <div className="teacher-documents-page__list">
          {documents.length > 0 ? (
            documents.map((document) => {
              const status = statusLabels[document.status];

              return (
                <Card
                  key={document.id}
                  className="teacher-document-card"
                  bordered={false}
                >
                  <Flex align="center" gap={12}>
                    <div className="teacher-document-card__icon">
                      {document.type === "pdf" ? (
                        <FilePdfOutlined />
                      ) : (
                        <FileImageOutlined />
                      )}
                    </div>

                    <div className="teacher-document-card__details">
                      <Text strong>{document.name}</Text>
                      <Text type="secondary">{document.size}</Text>
                    </div>
                  </Flex>

                  <Flex
                    align="center"
                    justify="space-between"
                    className="teacher-document-card__footer"
                  >
                    <Tag color={status.color}>{status.label}</Tag>

                    <Flex gap={4}>
                      {document.file?.originFileObj && (
                        <Button
                          type="text"
                          size="small"
                          icon={<EyeOutlined />}
                          onClick={() => {
                            const url = URL.createObjectURL(
                              document.file!.originFileObj as File,
                            );
                            window.open(url, "_blank", "noopener,noreferrer");
                          }}
                        />
                      )}

                      <Button
                        type="text"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(document.id)}
                      />
                    </Flex>
                  </Flex>
                </Card>
              );
            })
          ) : (
            <Card bordered={false}>
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="هنوز مدرکی ثبت نکرده‌اید"
              />
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherDocumentsPage;
