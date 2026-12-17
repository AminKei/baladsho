import { useNavigate } from "react-router-dom";
import { RightOutlined } from "@ant-design/icons";
import { Typography } from "antd";

import SupportContactCard from "./components/SupportContactCard/SupportContactCard";
import SupportInfoCards from "./components/SupportInfoCards/SupportInfoCards";
import SupportFAQ from "./components/SupportFAQ/SupportFAQ";

import "./SupportPage.css";
import { dictionary } from "@/dictionaries";

const { Text } = Typography;

function SupportPage() {
  const navigate = useNavigate();

  return (
    <div className="support-page">
      <header className="support-page__header">
        <button
          type="button"
          className="support-page__back"
          onClick={() => navigate(-1)}
          aria-label="بازگشت"
        >
          <RightOutlined />
        </button>

        <div className="support-page__header-info">
          <Text strong>{dictionary.common.support}</Text>
          <Text>برای هنرجویان و مدرسان {dictionary.common.appName}</Text>
        </div>
      </header>

      <main className="support-page__content">
        <SupportContactCard />

        <SupportInfoCards />

        <SupportFAQ />
      </main>
    </div>
  );
}

export default SupportPage;
