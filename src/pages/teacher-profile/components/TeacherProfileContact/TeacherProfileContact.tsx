
import { useState } from "react";
import { Button, Typography } from "antd";
import {
  PhoneOutlined,
  HeartOutlined,
  HeartFilled,
  FlagOutlined,
  LockOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeacherProfileContact.css";

const { Text } = Typography;

interface TeacherProfileContactProps {
  phoneNumber: string;
  isAuthenticated?: boolean;
  isFavorite?: boolean;
  onLogin: () => void;
  onReport?: () => void;
  onFavorite?: () => void;
}

function TeacherProfileContact({
  phoneNumber,
  isAuthenticated,
  isFavorite = false,
  onLogin,
  onReport,
  onFavorite,
}: TeacherProfileContactProps) {
  const [showPhone, setShowPhone] = useState(false);

  const handleContactClick = () => {
    if (!isAuthenticated) {
      onLogin();
      return;
    }

    setShowPhone(true);
  };

  return (
    <div className="teacher-profile-contact">
      <div className="teacher-profile-contact__inner">
        <div className="teacher-profile-contact__actions">
          <Button
            className="teacher-profile-contact__icon-button"
            icon={isFavorite ? <HeartFilled /> : <HeartOutlined />}
            aria-label={dictionary.teacher.profile.favorite}
            onClick={onFavorite}
          />

          <Button
            className="teacher-profile-contact__icon-button"
            icon={<FlagOutlined />}
            aria-label={dictionary.teacher.profile.report}
            onClick={onReport}
          />
        </div>

        <div className="teacher-profile-contact__main">
          {showPhone && isAuthenticated ? (
            <a
              href={`tel:${phoneNumber}`}
              className="teacher-profile-contact__phone"
              dir="ltr"
            >
              <PhoneOutlined />
              <span>{phoneNumber}</span>
            </a>
          ) : (
            <Button
              type="primary"
              block
              className="teacher-profile-contact__button"
              icon={
                isAuthenticated ? (
                  <PhoneOutlined />
                ) : (
                  <LockOutlined />
                )
              }
              onClick={handleContactClick}
            >
              {isAuthenticated
                ? dictionary.teacher.profile.showPhone
                : dictionary.teacher.profile.loginToShowPhone}
            </Button>
          )}

          {/* {!isAuthenticated && (
            <Text className="teacher-profile-contact__hint">
              {dictionary.teacher.profile.loginRequiredForPhone}
            </Text>
          )} */}
        </div>
      </div>
    </div>
  );
}

export default TeacherProfileContact;
