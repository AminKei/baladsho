
import { Button } from "antd";
import {
  SafetyCertificateOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./BecomeTeacher.css";

function BecomeTeacher() {
  const navigate = useNavigate();
  const content = dictionary.home.becomeTeachers;

  return (
    <section className="become-teacher" dir="rtl">
      <div className="become-teacher__decoration" />

      <div className="become-teacher__inner">
        <div className="become-teacher__badge">
          <SafetyCertificateOutlined />
          <span>{content.note}</span>
        </div>

        <div className="become-teacher__content">
          <h3 className="become-teacher__title">
            {content.title}
          </h3>

          <p className="become-teacher__description">
            {content.description}
          </p>
        </div>

        <div className="become-teacher__actions">
          <Button
            className="become-teacher__register"
            icon={<UserAddOutlined />}
            onClick={() => navigate(ROUTES.TEACHER_REGISTER)}
          >
            {content.button}
          </Button>

          <button
            type="button"
            className="become-teacher__panel-link"
            onClick={() => navigate(ROUTES.TEACHER_LOGIN)}
          >
            {/* {content.panelLink} */}
          </button>
        </div>
      </div>
    </section>
  );
}

export default BecomeTeacher;
