import { useNavigate } from "react-router-dom";
import { Button, Flex, Typography } from "antd";
import { RightOutlined } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

interface CategoriesHeaderProps {
  categoriesCount: number;
  skillsCount: number;
}

const { Title, Text } = Typography;

function CategoriesHeader({
  categoriesCount,
  skillsCount,
}: CategoriesHeaderProps) {
  const navigate = useNavigate();

  return (
    <Flex
      component="header"
      align="center"
      gap={2}
      dir="rtl"
      style={{
        position: "relative",
        minHeight: 52,
        padding: "7px 42px",
        background: "var(--app-surface)",
        borderBottom: "1px solid var(--app-border)",
      }}
    >
      <Button
        type="text"
        icon={<RightOutlined />}
        onClick={() => navigate(-1)}
        aria-label="بازگشت"
        style={{
          position: "absolute",
          right: 12,
          top: "50%",
          transform: "translateY(-50%)",
          width: 28,
          height: 32,
          minWidth: 28,
          padding: 0,
          color: "var(--app-text-secondary)",
          fontSize: 14,
        }}
      />

      <Flex vertical gap={2}>
        <Title
          level={5}
          style={{
            margin: 0,
            color: "var(--app-text)",
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {dictionary.categories.title}
        </Title>

        <Text
          style={{
            color: "var(--app-text-tertiary)",
            fontSize: 10,
          }}
        >
          {categoriesCount.toLocaleString("fa-IR")} دسته و بیش از{" "}
          {skillsCount.toLocaleString("fa-IR")} مهارت
        </Text>
      </Flex>
    </Flex>
  );
}

export default CategoriesHeader;
