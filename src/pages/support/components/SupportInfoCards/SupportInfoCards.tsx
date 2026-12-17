import { Typography } from "antd";
import {
  ClockCircleOutlined,
  CalendarOutlined,
  MessageOutlined,
} from "@ant-design/icons";

import "./SupportInfoCards.css";

const { Text } = Typography;

const supportInfo = [
  {
    id: "response",
    icon: <MessageOutlined />,
    title: "زمان پاسخ",
    value: "کمتر از ۴ ساعت",
    description: "در روزهای کاری",
  },
  {
    id: "days",
    icon: <CalendarOutlined />,
    title: "روزهای پاسخ‌گویی",
    value: "شنبه تا پنجشنبه",
    description: "به‌جز تعطیلات رسمی",
  },
  {
    id: "hours",
    icon: <ClockCircleOutlined />,
    title: "ساعت پاسخ‌گویی",
    value: "۹ تا ۱۸",
    description: "ساعت رسمی",
  },
];

function SupportInfoCards() {
  return (
    <section className="support-info">
      {supportInfo.map((item) => (
        <div className="support-info__card" key={item.id}>
          <div className="support-info__icon">{item.icon}</div>

          <Text className="support-info__title">{item.title}</Text>

          <Text className="support-info__value">{item.value}</Text>

          <Text className="support-info__description">{item.description}</Text>
        </div>
      ))}
    </section>
  );
}

export default SupportInfoCards;
