import { useState } from "react";
import { Button, Input, Typography, message } from "antd";
import {
  ArrowRightOutlined,
  MessageOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";
import "./TeacherOtpPage.css";

const { Title, Text } = Typography;

interface TeacherOtpLocationState {
  phoneNumber?: string;
}

function TeacherOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useTeacherAuth();
  const state = location.state as TeacherOtpLocationState | null;
  const phoneNumber = state?.phoneNumber ?? "";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    if (code.length !== 4) {
      message.warning("کد تأیید چهاررقمی را وارد کنید.");
      return;
    }

    setLoading(true);

    // تأیید آزمایشی؛ پس از اتصال API باید با پاسخ سرور جایگزین شود.
    navigate(ROUTES.TEACHER_REGISTER, {
      state: { phoneNumber },
    });
  };

  const handleEditPhone = () => {
    navigate(ROUTES.TEACHER_LOGIN, {
      state: { phoneNumber },
    });
  };

  const handleResendCode = () => {
    message.info("ارسال پیامک پس از اتصال سرویس فعال می‌شود.");
  };

  return (
    <div className="teacher-otp">
      <button
        type="button"
        className="teacher-otp__back"
        onClick={() => navigate(-1)}
        aria-label="بازگشت"
      >
        <ArrowRightOutlined />
      </button>

      <div className="teacher-otp__content">
        <div className="teacher-otp__icon">
          <MessageOutlined />
        </div>

        <Title level={2} className="teacher-otp__title">
          تأیید شماره موبایل
        </Title>

        <Text className="teacher-otp__description">
          کد تأیید چهاررقمی برای شماره موبایل زیر ارسال شده است.
        </Text>

        <div className="teacher-otp__phone">
          <Text dir="ltr">{phoneNumber || "شماره موبایل ثبت نشده"}</Text>

          <Button type="text" icon={<EditOutlined />} onClick={handleEditPhone}>
            ویرایش
          </Button>
        </div>

        <div className="teacher-otp__field">
          <Text className="teacher-otp__label">کد تأیید</Text>

          <Input
            value={code}
            onChange={(event) =>
              setCode(event.target.value.replace(/\D/g, "").slice(0, 4))
            }
            inputMode="numeric"
            maxLength={4}
            placeholder="----"
            className="teacher-otp__input"
            dir="ltr"
            autoComplete="one-time-code"
          />
        </div>

        <Button
          type="primary"
          size="large"
          block
          loading={loading}
          disabled={!phoneNumber || code.length !== 4}
          onClick={handleVerify}
          className="teacher-otp__submit"
        >
          تأیید و ادامه
        </Button>

        <div className="teacher-otp__resend">
          <Text>کد را دریافت نکرده‌اید؟</Text>

          <Button type="link" onClick={handleResendCode}>
            ارسال مجدد کد
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TeacherOtpPage;
