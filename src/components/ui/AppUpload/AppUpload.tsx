
import { Upload } from "antd";
import type { UploadProps } from "antd";
import { InboxOutlined } from "@ant-design/icons";

import "./AppUpload.css";

interface AppUploadProps {
  title: string;
  description?: string;
  accept?: string;
  multiple?: boolean;
  maxCount?: number;
  onFilesChange?: (files: File[]) => void;
}

function AppUpload({
  title,
  description,
  accept,
  multiple = false,
  maxCount = 1,
  onFilesChange,
}: AppUploadProps) {
  const handleChange: UploadProps["onChange"] = ({ fileList }) => {
    const files = fileList
      .map((file) => file.originFileObj)
      .filter((file): file is File => Boolean(file));

    onFilesChange?.(files);
  };

  return (
    <Upload.Dragger
      accept={accept}
      multiple={multiple}
      maxCount={maxCount}
      beforeUpload={() => false}
      onChange={handleChange}
      className="app-upload"
      aria-label={title}
    >
      <p className="app-upload__icon">
        <InboxOutlined />
      </p>

      <p className="app-upload__title">
        {title}
      </p>

      {description && (
        <p className="app-upload__description">
          {description}
        </p>
      )}
    </Upload.Dragger>
  );
}

export default AppUpload;
