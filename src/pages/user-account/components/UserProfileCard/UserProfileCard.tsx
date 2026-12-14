import { Avatar, Button, Card, Flex, Typography } from "antd";
import {
  UserOutlined,
  EditOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";

import type { UserProfile } from "@/features/user-profile/types/user-profile.types";

import "./UserProfileCard.css";

const { Text, Title } = Typography;

interface UserProfileCardProps {
  profile: UserProfile;
  labels: {
    active: string;
    inactive: string;
    joinedAt: string;
    saved: string;
    reviews: string;
    contactRequests: string;
    edit: string;
  };
  onEdit: () => void;
}

function UserProfileCard({ profile, labels, onEdit }: UserProfileCardProps) {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const stats = [
    {
      key: "saved",
      value: profile.savedCount ?? 0,
      label: labels.saved,
    },
    {
      key: "reviews",
      value: profile.reviewCount ?? 0,
      label: labels.reviews,
    },
    {
      key: "contacts",
      value: profile.contactRequestCount ?? 0,
      label: labels.contactRequests,
    },
  ];

  return (
    <Card className="user-profile-card" styles={{ body: { padding: 0 } }}>
      <div className="user-profile-card__cover" />

      <div className="user-profile-card__content">
        <Flex
          align="flex-start"
          justify="space-between"
          className="user-profile-card__main"
        >
          <Avatar
            size={85}
            src={profile.avatar}
            icon={<UserOutlined />}
            className="user-profile-card__avatar"
          />

          <Button
            type="text"
            size="small"
            icon={<EditOutlined  size={10}/>}
            className="user-profile-card__edit"
            onClick={onEdit}
          >
            {labels.edit}
          </Button>
        </Flex>

        <Flex vertical gap={12} className="user-profile-card__details">
          <Flex align="center" justify="space-between" wrap="wrap" gap={8}>
            <Title level={5} className="user-profile-card__name">
              {fullName}
            </Title>

            <Flex
              align="center"
              gap={5}
              className={`user-profile-card__status ${
                profile.isActive
                  ? "user-profile-card__status--active"
                  : "user-profile-card__status--inactive"
              }`}
            >
              <CheckCircleFilled />
              <Text style={{fontSize:12}} >{profile.isActive ? labels.active : labels.inactive}</Text>
            </Flex>
          </Flex>

          <Flex align="center" gap={6} wrap="wrap">
            {profile.city && (
              <Text className="user-profile-card__meta">
                <EnvironmentOutlined />
                {profile.city}
              </Text>
            )}

            {profile.joinedAt && (
              <Text className="user-profile-card__meta">
                <CalendarOutlined />
                {labels.joinedAt} {profile.joinedAt}
              </Text>
            )}
          </Flex>

          {profile.mobile && (
            <Text className="user-profile-card__mobile" dir="ltr">
              {profile.mobile}
            </Text>
          )}
        </Flex>
      </div>

      <Flex className="user-profile-card__stats">
        {stats.map((stat) => (
          <Flex
            key={stat.key}
            vertical
            align="center"
            justify="center"
            className="user-profile-card__stat"
          >
            <Title level={5} className="user-profile-card__stat-value">
              {stat.value}
            </Title>

            <Text className="user-profile-card__stat-label">{stat.label}</Text>
          </Flex>
        ))}
      </Flex>
    </Card>
  );
}

export default UserProfileCard;
