
import { Typography } from "antd";
import { SafetyCertificateFilled } from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeachersResultsInfo.css";

const { Text } = Typography;

interface TeachersResultsInfoProps {
  count: number;
}

function TeachersResultsInfo({ count }: TeachersResultsInfoProps) {
  return (
    <div className="teachers-results-info">
      <div className="teachers-results-info__count">
        <Text className="teachers-results-info__label">
          {dictionary.teachers.results.found}
        </Text>

        <Text className="teachers-results-info__number">
          {count.toLocaleString("fa-IR")}
        </Text>
      </div>

      <div className="teachers-results-info__notice">
        <SafetyCertificateFilled className="teachers-results-info__icon" />

        <Text className="teachers-results-info__description">
          {dictionary.teachers.results.verifiedNotice}
        </Text>
      </div>
    </div>
  );
}

export default TeachersResultsInfo;
