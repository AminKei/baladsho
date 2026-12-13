import type { ReactNode } from "react";
import { Card, Flex, Tag, Typography } from "antd";
import {
  SearchOutlined,
  UserAddOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./HomeAbout.css";

const { Title, Paragraph } = Typography;

const featureIcons: Record<string, ReactNode> = {
  discovery: <SearchOutlined />,
  profile: <UserAddOutlined />,
  variety: <UserAddOutlined />,
  communication: <PhoneOutlined />,
};

function HomeAbout() {
  const content = dictionary.home.about;

  return (
    <Card className="home-about" bordered>
      <Flex vertical gap={17}>
        <Flex
          align="center"
          justify="space-between"
          gap={10}
          className="home-about__header"
        >
          <Title level={5} className="home-about__title">
            {content.title}
          </Title>

          <Tag bordered={false} className="home-about__badge">
            {dictionary.home.wayCount}
          </Tag>
        </Flex>

        <Flex vertical gap={16} className="home-about__steps">
          {content.features.map((feature) => (
            <Flex
              key={feature.id}
              align="center"
              gap={11}
              className="home-about__step"
            >
              <Flex
                align="center"
                justify="center"
                className="home-about__icon"
              >
                {featureIcons[feature.id] ?? <SearchOutlined />}
              </Flex>

              <Flex vertical flex={1} className="home-about__content">
                <Title level={5} className="home-about__step-title">
                  {feature.title}
                </Title>

                <Paragraph className="home-about__description">
                  {feature.description}
                </Paragraph>
              </Flex>
            </Flex>
          ))}
        </Flex>
      </Flex>
    </Card>
  );
}

export default HomeAbout;
