
import { Avatar, Card, Tag, Typography } from "antd";
import {
  CheckCircleFilled,
  EyeOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";

import type { TeacherPublicProfile } from "@/features/teachers/types/teacher-public-profile.types";
import { dictionary } from "@/dictionaries";

import "./TeacherProfileInfo.css";

const { Text } = Typography;

interface TeacherProfileInfoProps {
  teacher: TeacherPublicProfile;
}

function TeacherProfileInfo({ teacher }: TeacherProfileInfoProps) {
  const fullName = `${teacher.firstName} ${teacher.lastName}`;

  return (
    <Card
      className="teacher-profile-info"
      bordered={false}
      styles={{ body: { padding: 0 } }}
    >
      <div className="teacher-profile-info__cover">
        {teacher.isVerified && (
          <Tag className="teacher-profile-info__verified-badge">
            <CheckCircleFilled />
            <span>{dictionary.teacher.profile.verifiedIdentity}</span>
          </Tag>
        )}
      </div>

      <div className="teacher-profile-info__body">
        <div className="teacher-profile-info__identity">
          <Avatar
            className="teacher-profile-info__avatar"
            src={teacher.avatar}
            icon={<UserOutlined />}
            size={96}
          />

          <div className="teacher-profile-info__details">
            <div className="teacher-profile-info__name-row">
              <h2 className="teacher-profile-info__name">
                {fullName}
              </h2>

              {teacher.isVerified && (
                <CheckCircleFilled className="teacher-profile-info__verified" />
              )}
            </div>

            <Text className="teacher-profile-info__skill">
              {teacher.skillTitle}
            </Text>
          </div>

          {teacher.introduction && (
            <p className="teacher-profile-info__introduction">
              {teacher.introduction}
            </p>
          )}
        </div>

        <div className="teacher-profile-info__stats">
          {teacher.profileViews !== undefined && (
            <div className="teacher-profile-info__stat teacher-profile-info__stat--primary">
              <EyeOutlined />
              <span>
                {teacher.profileViews.toLocaleString("fa-IR")}
                {" "}
                {dictionary.teacher.header.profileViews}
              </span>
            </div>
          )}

          {teacher.studentsCount !== undefined && (
            <div className="teacher-profile-info__stat">
              <TeamOutlined />
              <span>
                {teacher.studentsCount.toLocaleString("fa-IR")}
                {" "}
                {dictionary.teacher.profile.studentsCount}
              </span>
            </div>
          )}
        </div>

        <div className="teacher-profile-info__footer">
          <div className="teacher-profile-info__price">
            <Text className="teacher-profile-info__price-label">
              {dictionary.teacher.profile.price}
            </Text>

            <strong>
              {teacher.pricePerSession != null
                ? `${teacher.pricePerSession.toLocaleString("fa-IR")} ${dictionary.common.currency}`
                : dictionary.teacher.profile.priceUnavailable}
            </strong>
          </div>

          {teacher.responseTime && (
            <div className="teacher-profile-info__response">
              <Text className="teacher-profile-info__response-label">
                {dictionary.teacher.profile.responseTime}
              </Text>

              <strong>{teacher.responseTime}</strong>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

export default TeacherProfileInfo;
