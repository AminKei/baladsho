import { Button, Flex, Typography } from "antd";
import { SafetyCertificateOutlined, UserAddOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./BecomeTeacher.css";

const { Title, Paragraph, Text } = Typography;

function BecomeTeacher() {
  const navigate = useNavigate();
  const content = dictionary.home.becomeTeachers;

  return (
    <section className="become-teacher" dir="rtl">
      <Flex
        vertical
        align="flex-start"
        gap={9}
        className="become-teacher__inner"
      >
        <Flex align="center" gap={5} className="become-teacher__badge">
          <SafetyCertificateOutlined />
          <Text>{content.note}</Text>
        </Flex>

        <Flex vertical className="become-teacher__content">
          <Title level={4} className="become-teacher__title">
            {content.title}
          </Title>

          <Paragraph className="become-teacher__description">
            {content.description}
          </Paragraph>
        </Flex>

        <Flex align="center" gap={14} className="become-teacher__actions">
          <Button
            className="become-teacher__register"
            icon={<UserAddOutlined />}
            onClick={() => navigate(ROUTES.TEACHER_REGISTER)}
          >
            {content.button}
          </Button>

          <Button
            type="text"
            className="become-teacher__panel-link"
            onClick={() => navigate(ROUTES.TEACHER_LOGIN)}
          >
            {/* {content.panelLink} */}
          </Button>
        </Flex>
      </Flex>
    </section>
  );
}

export default BecomeTeacher;
