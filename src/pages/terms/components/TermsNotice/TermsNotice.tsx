import { Typography } from "antd";
import { LaptopOutlined } from "@ant-design/icons";

import "./TermsNotice.css";

const { Text } = Typography;

function TermsNotice() {
  return (
    <section className="terms-notice">
      <div className="terms-notice__icon">
        <LaptopOutlined />
      </div>

      <div className="terms-notice__content">
        <Text className="terms-notice__title">
          قبل از استفاده، این صفحه را بخوانید
        </Text>

        <Text className="terms-notice__description">
          استفاده از بلدشو برای هنرجویان و مدرسان به معنی پذیرش این شرایط است.
          اگر با بخشی موافق نیستید، لطفاً از حساب خود استفاده نکنید.
        </Text>
      </div>
    </section>
  );
}

export default TermsNotice;
