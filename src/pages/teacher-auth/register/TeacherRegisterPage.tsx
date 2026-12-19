import { useState } from "react";
import {
  Alert,
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Steps,
  Typography,
  Upload,
  message,
} from "antd";
import type { UploadFile } from "antd";
import {
  ArrowRightOutlined,
  CloudUploadOutlined,
  DesktopOutlined,
  EnvironmentOutlined,
  SwapOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";

import "./TeacherRegisterPage.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

interface TeacherRegisterValues {
  firstName: string;
  lastName: string;
  nationalId: string;
  birthDate: string;
  category: string;
  subSkill: string;
  city: string;
  introduction: string;
  sessionPrice: number;
  experienceYears: number;
  previousJobTitle: string;
  previousInstitute: string;
  previousDescription: string;
  documents: UploadFile[];
  teachingMode: "online" | "in-person" | "hybrid";
  teachingArea: string;
  address: string;
  contactPhone: string;
  acceptedRules: boolean;
}

interface TeacherRegisterLocationState {
  phoneNumber?: string;
}

const steps = [
  { title: "شماره موبایل" },
  { title: "اطلاعات فردی" },
  { title: "معرفی و سابقه" },
  { title: "مدارک" },
  { title: "شیوه تدریس" },
  { title: "تأیید نهایی" },
];

const stepFields: (keyof TeacherRegisterValues)[][] = [
  [],
  [
    "firstName",
    "lastName",
    "nationalId",
    "birthDate",
    "category",
    "subSkill",
    "city",
  ],
  [
    "introduction",
    "sessionPrice",
    "experienceYears",
    "previousJobTitle",
    "previousInstitute",
    "previousDescription",
  ],
  [],
  ["teachingMode", "teachingArea", "address", "contactPhone"],
  ["acceptedRules"],
];

const categories = [
  "موسیقی",
  "برنامه‌نویسی",
  "زبان‌های خارجی",
  "مهارت‌های تجسمی",
  "عکاسی و فیلم",
  "درسی و کنکور",
  "ورزش و سلامت",
  "آشپزی و شیرینی",
  "کسب‌وکار و مارکتینگ",
  "مهارت‌های دیجیتال",
];

const languageSkills = [
  "زبان انگلیسی",
  "آلمانی و نقال",
  "زبان آلمانی",
  "زبان ایتالیایی",
  "زبان فرانسه",
  "ترکی استانبولی",
  "زبان عربی",
];

const cities = [
  { value: "تهران", label: "تهران" },
  { value: "مشهد", label: "مشهد" },
  { value: "اصفهان", label: "اصفهان" },
  { value: "شیراز", label: "شیراز" },
  { value: "تبریز", label: "تبریز" },
  { value: "کرج", label: "کرج" },
  { value: "قم", label: "قم" },
  { value: "سایر", label: "سایر شهرها" },
];

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function TeacherRegisterPage() {
  const [form] = Form.useForm<TeacherRegisterValues>();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useTeacherAuth();

  const state = location.state as TeacherRegisterLocationState | null;
  const phoneNumber = state?.phoneNumber ?? "";

  const category = Form.useWatch("category", form);
  const teachingMode = Form.useWatch("teachingMode", form);

  const handleNext = async () => {
    try {
      await form.validateFields(stepFields[currentStep]);

      setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      // خطاهای اعتبارسنجی در فرم نمایش داده می‌شوند.
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((step) => step - 1);
    } else {
      navigate(-1);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinish = async (values: TeacherRegisterValues) => {
    setSubmitting(true);

    try {
      console.log("Teacher registration form:", {
        ...values,
        phoneNumber,
      });

      // نشست آزمایشی تا زمان اتصال بک‌اند
      login({
        accessToken: `mock-teacher-token-${Date.now()}`,
      });

      message.success("درخواست ثبت‌نام شما با موفقیت ثبت شد.");

      navigate(ROUTES.TEACHER_DASHBOARD, {
        replace: true,
      });
    } catch {
      message.error("ثبت درخواست با مشکل مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <Form.Item
              name="firstName"
              label="نام و نام خانوادگی"
              rules={[{ required: true, message: "نام خود را وارد کنید." }]}
            >
              <Input size="large" placeholder="مثلاً سینا محمدی" />
            </Form.Item>

            <div className="teacher-register__two-columns">
              <Form.Item
                name="nationalId"
                label="کد ملی"
                rules={[
                  { required: true, message: "کد ملی را وارد کنید." },
                  {
                    validator: (_, value) => {
                      const normalized = normalizeDigits(value || "");
                      return /^\d{10}$/.test(normalized)
                        ? Promise.resolve()
                        : Promise.reject(new Error("کد ملی باید ۱۰ رقم باشد."));
                    },
                  },
                ]}
              >
                <Input
                  size="large"
                  maxLength={10}
                  inputMode="numeric"
                  placeholder="۰۰۱۲۳۴۵۶۷۸"
                />
              </Form.Item>

              <Form.Item
                name="birthDate"
                label="تاریخ تولد"
                rules={[
                  { required: true, message: "تاریخ تولد را وارد کنید." },
                ]}
              >
                {/* <Input size="large" placeholder="۱۳۷۰/۰۵/۱۲" /> */}
                <DatePicker size="large"  placeholder="۱۳۷۰/۰۵/۱۲"/>
              </Form.Item>
            </div>

            <Text className="teacher-register__field-hint">
              تاریخ تولد را به شکل سال/ماه/روز وارد کنید.
            </Text>

            <Form.Item
              name="category"
              label="دسته‌بندی مهارت"
              rules={[{ required: true, message: "یک دسته‌بندی انتخاب کنید." }]}
            >
              <Radio.Group className="teacher-register__chips">
                {categories.map((item) => (
                  <Radio.Button key={item} value={item}>
                    {item}
                  </Radio.Button>
                ))}
              </Radio.Group>
            </Form.Item>

            {category === "زبان‌های خارجی" && (
              <Form.Item
                name="subSkill"
                label="مهارت اصلی"
                rules={[
                  { required: true, message: "مهارت اصلی را انتخاب کنید." },
                ]}
              >
                <Radio.Group className="teacher-register__chips">
                  {languageSkills.map((item) => (
                    <Radio.Button key={item} value={item}>
                      {item}
                    </Radio.Button>
                  ))}
                </Radio.Group>
              </Form.Item>
            )}

            {category && category !== "زبان‌های خارجی" && (
              <Form.Item
                name="subSkill"
                label="مهارت تخصصی"
                rules={[
                  { required: true, message: "مهارت تخصصی را وارد کنید." },
                ]}
              >
                <Input
                  size="large"
                  placeholder="مهارت تخصصی خود را وارد کنید"
                />
              </Form.Item>
            )}

            <Form.Item
              name="city"
              label="شهر تدریس"
              rules={[{ required: true, message: "شهر را انتخاب کنید." }]}
            >
              <Select
                size="large"
                showSearch
                placeholder="انتخاب شهر"
                options={cities}
              />
            </Form.Item>
          </>
        );

      case 2:
        return (
          <>
            <Form.Item
              name="introduction"
              label="معرفی کوتاه"
              rules={[
                { required: true, message: "معرفی کوتاه را وارد کنید." },
                { min: 20, message: "حداقل ۲۰ کاراکتر وارد کنید." },
                { max: 400, message: "حداکثر ۴۰۰ کاراکتر مجاز است." },
              ]}
            >
              <TextArea
                rows={4}
                maxLength={400}
                showCount
                placeholder="روش تدریس، مخاطب هدف و تجربه‌هایی که هنرجو با شما به دست می‌آورد را بنویسید..."
              />
            </Form.Item>

            <Text className="teacher-register__field-hint">
              این متن در بالای پروفایل عمومی شما نمایش داده می‌شود.
            </Text>

            <div className="teacher-register__two-columns">
              <Form.Item name="sessionPrice" label="هزینه هر جلسه (اختیاری)">
                <InputNumber
                  size="large"
                  min={0}
                  controls={false}
                  className="teacher-register__number-input"
                  placeholder="۳۲۰۰۰۰"
                  formatter={(value) =>
                    value
                      ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                      : ""
                  }
                  parser={(value: any) =>
                    Number((value || "").replace(/[^\d]/g, ""))
                  }
                />
              </Form.Item>

              <Form.Item
                name="experienceYears"
                label="سابقه تدریس (سال)"
                rules={[
                  { required: true, message: "سابقه تدریس را وارد کنید." },
                ]}
              >
                <InputNumber
                  size="large"
                  min={0}
                  max={80}
                  controls={false}
                  className="teacher-register__number-input"
                  placeholder="۵"
                />
              </Form.Item>
            </div>

            <Text className="teacher-register__field-hint">
              می‌توانید مبلغ را بعداً با توافق هنرجو تغییر دهید.
            </Text>

            <div className="teacher-register__experience-box">
              <Text strong>آخرین سابقه شغلی یا تدریس</Text>

              <Form.Item name="previousJobTitle">
                <Input size="large" placeholder="عنوان شغلی / عنوان دوره" />
              </Form.Item>

              <Form.Item name="previousInstitute">
                <Input size="large" placeholder="نام آموزشگاه یا مجموعه" />
              </Form.Item>

              <Form.Item name="previousDescription">
                <TextArea
                  rows={4}
                  maxLength={500}
                  showCount
                  placeholder="شرح کوتاه وظایف و دستاوردها..."
                />
              </Form.Item>
            </div>
          </>
        );

      case 3:
        return (
          <>
            <Alert
              showIcon={false}
              type="success"
              className="teacher-register__upload-alert"
              message="برای دریافت نشان تأیید، تصویر مدارک تحصیلی، گواهی تدریس یا نمونه‌کار خود را بارگذاری کنید. فایل‌ها فقط توسط تیم بررسی دیده می‌شوند."
            />

            <Form.Item
              name="documents"
              valuePropName="fileList"
              getValueFromEvent={(event) => event?.fileList}
            >
              <Upload.Dragger
                beforeUpload={() => false}
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                maxCount={5}
                className="teacher-register__dragger"
              >
                <div className="teacher-register__upload-icon">
                  <CloudUploadOutlined />
                </div>

                <Text strong>انتخاب فایل مدارک</Text>
                <Text className="teacher-register__upload-hint">
                  تصویر یا PDF – حداکثر ۵ فایل
                </Text>
              </Upload.Dragger>
            </Form.Item>
          </>
        );

      case 4:
        return (
          <>
            <Form.Item
              name="teachingMode"
              label="شیوه تدریس"
              rules={[
                { required: true, message: "شیوه تدریس را انتخاب کنید." },
              ]}
            >
              <Radio.Group className="teacher-register__mode-cards">
                <Radio value="online">
                  <span className="teacher-register__mode-icon">
                    <DesktopOutlined />
                  </span>
                  <span className="teacher-register__mode-text">
                    <strong>آنلاین</strong>
                    <small>کلاس با تماس تصویری</small>
                  </span>
                </Radio>

                <Radio value="in-person">
                  <span className="teacher-register__mode-icon">
                    <EnvironmentOutlined />
                  </span>
                  <span className="teacher-register__mode-text">
                    <strong>حضوری</strong>
                    <small>در محل مشخص</small>
                  </span>
                </Radio>

                <Radio value="hybrid">
                  <span className="teacher-register__mode-icon">
                    <SwapOutlined />
                  </span>
                  <span className="teacher-register__mode-text">
                    <strong>هر دو</strong>
                    <small>انعطاف‌پذیر</small>
                  </span>
                </Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="teachingArea"
              label="محدوده یا محدوده تدریس"
              rules={[
                { required: true, message: "محدوده تدریس را وارد کنید." },
              ]}
            >
              <Input size="large" placeholder="مثلاً ونک، سعادت‌آباد و اطراف" />
            </Form.Item>

            {(teachingMode === "in-person" || teachingMode === "hybrid") && (
              <Form.Item
                name="address"
                label="آدرس محل آموزش"
                rules={[
                  { required: true, message: "آدرس محل آموزش را وارد کنید." },
                ]}
              >
                <TextArea
                  rows={4}
                  placeholder="خیابان، کوچه، پلاک و واحد محل برگزاری کلاس حضوری..."
                />
              </Form.Item>
            )}

            <Text className="teacher-register__field-hint">
              آدرس دقیق فقط بعد از هماهنگی کلاس به هنرجو نشان داده می‌شود.
            </Text>

            <Form.Item
              name="contactPhone"
              label="شماره تماس عمومی"
              rules={[{ required: true, message: "شماره تماس را وارد کنید." }]}
              initialValue={phoneNumber}
            >
              <Input
                size="large"
                inputMode="numeric"
                dir="ltr"
                placeholder="09121234567"
              />
            </Form.Item>

            <Text className="teacher-register__field-hint">
              این شماره در پروفایل عمومی شما نمایش داده می‌شود.
            </Text>
          </>
        );

      case 5:
        return (
          <>
            <Title level={4}>تأیید نهایی اطلاعات</Title>

            <Text className="teacher-register__hint">
              اطلاعات ثبت‌نام خود را بررسی کنید و قوانین فعالیت مدرسین را
              بپذیرید.
            </Text>

            <div className="teacher-register__rules">
              <Text strong>قوانین فعالیت مدرسین</Text>
              <Text>اطلاعات واردشده باید صحیح و متعلق به خود شما باشد.</Text>
              <Text>
                مسئولیت محتوای آموزشی و نحوه ارائه کلاس‌ها بر عهده مدرس است.
              </Text>
              <Text>
                درخواست ثبت‌نام پس از بررسی و تأیید مدیریت نهایی می‌شود.
              </Text>
            </div>

            <Form.Item
              name="acceptedRules"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error("برای ادامه باید قوانین را تأیید کنید."),
                        ),
                },
              ]}
            >
              <Checkbox>قوانین و مقررات فعالیت در بلدشو را می‌پذیرم.</Checkbox>
            </Form.Item>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="teacher-register">
      <header className="teacher-register__header">
        <button
          type="button"
          className="teacher-register__back"
          onClick={handlePrevious}
          aria-label="بازگشت"
        >
          <ArrowRightOutlined />
        </button>

        <div className="teacher-register__header-info">
          <Text strong>ثبت‌نام مدرس</Text>
          <Text>مرحله {currentStep} از ۵</Text>
        </div>
      </header>

      <div className="teacher-register__progress">
        <Steps
          current={currentStep}
          size="small"
          responsive={false}
          labelPlacement="vertical"
          className="teacher-register__steps"
          items={steps}
          
        />
      </div>

      <Form
        form={form}
        layout="vertical"
        requiredMark="optional"
        onFinish={handleFinish}
        className="teacher-register__form"
        initialValues={{
          teachingMode: "online",
          documents: [],
          acceptedRules: false,
          contactPhone: phoneNumber,
        }}
      >
        <main className="teacher-register__step-content">
          {renderStepContent()}
        </main>

        <footer className="teacher-register__actions">
          <Button
            size="large"
            className="teacher-register__previous"
            onClick={handlePrevious}
          >
            <ArrowRightOutlined />
            مرحله قبل
          </Button>

          {currentStep < 5 ? (
            <Button
              type="primary"
              size="large"
              onClick={handleNext}
              className="teacher-register__next"
            >
              مرحله بعد
            </Button>
          ) : (
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={submitting}
              className="teacher-register__next"
            >
              ثبت درخواست
            </Button>
          )}
        </footer>
      </Form>
    </div>
  );
}

export default TeacherRegisterPage;
