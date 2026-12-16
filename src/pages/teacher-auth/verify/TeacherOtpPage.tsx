
import { useRef, useState } from "react";
import { Button, Typography, message } from "antd";
import {
  ArrowRightOutlined,
  ReadOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TeacherOtpPage.css";

const { Title, Text } = Typography;

interface TeacherOtpLocationState {
  phoneNumber?: string;
}

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function toPersianDigits(value: string) {
  return value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}

function TeacherOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as TeacherOtpLocationState | null;
  const phoneNumber = state?.phoneNumber ?? "";

  const [code, setCode] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const codeValue = code.join("");

  const handleCodeChange = (index: number, value: string) => {
    const normalized = normalizeDigits(value).replace(/\D/g, "");

    if (!normalized) {
      const nextCode = [...code];
      nextCode[index] = "";
      setCode(nextCode);
      return;
    }

    const nextCode = [...code];

    if (normalized.length > 1) {
      const pastedCode = normalized.slice(0, 4).split("");

      pastedCode.forEach((digit, pastedIndex) => {
        nextCode[pastedIndex] = digit;
      });

      setCode(nextCode);

      const nextIndex = Math.min(pastedCode.length, 3);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    nextCode[index] = normalized[0];
    setCode(nextCode);

    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!phoneNumber) {
      message.warning("شماره موبایل ثبت نشده است.");
      navigate(ROUTES.TEACHER_LOGIN, { replace: true });
      return;
    }

    if (codeValue.length !== 4) {
      message.warning("کد تأیید چهاررقمی را وارد کنید.");
      return;
    }

    setLoading(true);

    // تأیید آزمایشی؛ پس از اتصال API با پاسخ واقعی سرور جایگزین شود.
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
      <header className="teacher-otp__header">
        <button
          type="button"
          className="teacher-otp__back"
          onClick={() => navigate(-1)}
          aria-label="بازگشت"
        >
          <ArrowRightOutlined />
        </button>

        <div className="teacher-otp__header-info">
          <Text strong>ورود مدرسین</Text>
          <Text>مخصوص مدرسین تاییدشده بلدشو</Text>
        </div>
      </header>

      <main className="teacher-otp__content">
        <div className="teacher-otp__intro">
          <div className="teacher-otp__icon">
            <ReadOutlined />
          </div>

          <Title level={3} className="teacher-otp__title">
            کد ورود مدرس
          </Title>

          <Text className="teacher-otp__description">
            کد ۴ رقمی به شماره{" "}
            <Text strong dir="ltr">
              {toPersianDigits(phoneNumber)}
            </Text>{" "}
            پیامک شد.
          </Text>
        </div>

        <div className="teacher-otp__code-wrapper">
          <div className="teacher-otp__code-inputs" dir="ltr">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit ? toPersianDigits(digit) : ""}
                aria-label={`رقم ${index + 1} کد تأیید`}
                className={`teacher-otp__digit ${
                  digit ? "teacher-otp__digit--filled" : ""
                }`}
                onChange={(event) =>
                  handleCodeChange(index, event.target.value)
                }
                onKeyDown={(event) => handleKeyDown(index, event)}
              />
            ))}
          </div>
        </div>

        <Button
          type="primary"
          size="large"
          block
          loading={loading}
          disabled={!phoneNumber || codeValue.length !== 4}
          onClick={handleVerify}
          className="teacher-otp__submit"
        >
          <SafetyCertificateOutlined />
          تأیید و ورود به پنل
        </Button>

        <div className="teacher-otp__resend">
          <Button type="link" onClick={handleEditPhone}>
            ویرایش شماره
          </Button>

          <Button type="link" onClick={handleResendCode}>
            ارسال مجدد در ۵۷ ثانیه
          </Button>
        </div>

     

        <div className="teacher-otp__user-link">
          <Text>مدرس نیستید؟</Text>
          <button
            type="button"
            onClick={() => navigate(ROUTES.USER_LOGIN)}
          >
            ورود به حساب کاربری
          </button>
        </div>
      </main>
    </div>
  );
}

export default TeacherOtpPage;
