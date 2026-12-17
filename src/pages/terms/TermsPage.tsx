import { useEffect, useState } from "react";
import { Typography } from "antd";
import {
  SafetyCertificateOutlined,
  UserOutlined,
  ReadOutlined,
  TeamOutlined,
  FileTextOutlined,
  LockOutlined,
  WarningOutlined,
  SyncOutlined,
  RightOutlined,
} from "@ant-design/icons";

import TermsNotice from "./components/TermsNotice/TermsNotice";
import TermsNavigation from "./components/TermsNavigation/TermsNavigation";
import TermsSection from "./components/TermsSection/TermsSection";
import TermsSupport from "./components/TermsSupport/TermsSupport";

import "./TermsPage.css";
import { useNavigate } from "react-router-dom";

const { Text, Title } = Typography;

const termsSections = [
  {
    id: "general",
    number: "۰۱",
    title: "قوانین عمومی",
    icon: <SafetyCertificateOutlined />,
    paragraphs: [
      "بلدشو بستری برای معرفی مدرسان و ارتباط میان مدرسان و هنرجویان است. استفاده از خدمات این پلتفرم به معنی مطالعه و پذیرش شرایط استفاده از آن است.",
      "تمام کاربران موظف‌اند هنگام استفاده از بلدشو، قوانین جاری کشور و مقررات این پلتفرم را رعایت کنند.",
    ],
    items: [
      "استفاده از بلدشو باید با اطلاعات صحیح و واقعی انجام شود.",
      "کاربران نباید از امکانات پلتفرم برای فعالیت‌های غیرقانونی استفاده کنند.",
      "هر کاربر مسئول فعالیت‌هایی است که از طریق حساب کاربری او انجام می‌شود.",
    ],
  },
  {
    id: "account",
    number: "۰۲",
    title: "حساب کاربری",
    icon: <UserOutlined />,
    paragraphs: [
      "برای استفاده از برخی امکانات بلدشو، ایجاد حساب کاربری ضروری است. کاربران باید اطلاعات موردنیاز را به‌درستی وارد کرده و در صورت تغییر، آن‌ها را به‌روزرسانی کنند.",
    ],
    items: [
      "هر کاربر مسئول حفظ امنیت اطلاعات ورود و کدهای تأیید خود است.",
      "استفاده از شماره تماس دیگران بدون اجازه آن‌ها مجاز نیست.",
      "ایجاد حساب‌های جعلی یا ارائه اطلاعات هویتی نادرست ممنوع است.",
      "در صورت مشاهده فعالیت مشکوک در حساب، کاربر باید موضوع را به پشتیبانی اطلاع دهد.",
    ],
  },
  {
    id: "teachers",
    number: "۰۳",
    title: "قوانین و تعهدات مدرسان",
    icon: <ReadOutlined />,
    paragraphs: [
      "مدرسان با ثبت‌نام در بلدشو، مسئولیت صحت اطلاعات حرفه‌ای، سوابق و مدارکی را که در پروفایل خود ارائه می‌کنند، می‌پذیرند.",
    ],
    items: [
      "اطلاعات تخصص، مهارت و سوابق آموزشی باید واقعی و قابل استناد باشند.",
      "مدرسان باید مدارک درخواستی را به‌صورت صحیح و خوانا ارائه کنند.",
      "ارائه خدمات آموزشی باید مطابق توضیحات و اطلاعات درج‌شده در پروفایل باشد.",
      "مدرسان نباید از اطلاعات تماس یا اطلاعات شخصی هنرجویان سوءاستفاده کنند.",
      "هرگونه تغییر مهم در اطلاعات حرفه‌ای باید در پروفایل مدرس اصلاح شود.",
    ],
  },
  {
    id: "students",
    number: "۰۴",
    title: "قوانین و تعهدات هنرجویان",
    icon: <TeamOutlined />,
    paragraphs: [
      "هنرجویان موظف‌اند هنگام جستجو، ارتباط و استفاده از خدمات مدرسان، احترام متقابل و اصول رفتار حرفه‌ای را رعایت کنند.",
    ],
    items: [
      "هنرجویان باید هنگام ثبت‌نام، اطلاعات صحیح وارد کنند.",
      "اطلاعات تماس مدرسان نباید بدون اجازه آن‌ها منتشر شود.",
      "ثبت نظر و بازخورد باید بر اساس تجربه واقعی و با رعایت احترام انجام شود.",
      "هرگونه رفتار توهین‌آمیز، تهدیدآمیز یا مزاحمت برای مدرسان ممنوع است.",
    ],
  },
  {
    id: "content",
    number: "۰۵",
    title: "محتوا و مالکیت معنوی",
    icon: <FileTextOutlined />,
    paragraphs: [
      "محتوایی که کاربران در بلدشو منتشر می‌کنند، از جمله تصاویر، توضیحات، اطلاعات آموزشی و نظرات، باید قانونی و متعلق به خودشان یا دارای مجوز استفاده باشد.",
    ],
    items: [
      "انتشار محتوای کپی‌شده بدون اجازه صاحب اثر مجاز نیست.",
      "انتشار محتوای توهین‌آمیز، گمراه‌کننده یا غیرقانونی ممنوع است.",
      "حقوق مالکیت معنوی محتوای متعلق به بلدشو محفوظ است.",
      "کاربران مسئول محتوایی هستند که در پلتفرم منتشر می‌کنند.",
    ],
  },
  {
    id: "privacy",
    number: "۰۶",
    title: "حریم خصوصی و اطلاعات کاربران",
    icon: <LockOutlined />,
    paragraphs: [
      "بلدشو برای ارائه خدمات خود ممکن است اطلاعاتی مانند شماره تماس، اطلاعات پروفایل و اطلاعات موردنیاز برای مدیریت حساب را دریافت و پردازش کند.",
      "اطلاعات کاربران باید صرفاً در چارچوب ارائه خدمات، پشتیبانی و بهبود عملکرد پلتفرم و مطابق سیاست حریم خصوصی مورد استفاده قرار گیرد.",
    ],
    items: [
      "کاربران باید از انتشار اطلاعات شخصی دیگران بدون رضایت آن‌ها خودداری کنند.",
      "اطلاعات حساب کاربری نباید در اختیار اشخاص غیرمجاز قرار گیرد.",
      "جزئیات نحوه جمع‌آوری و پردازش اطلاعات در سیاست حریم خصوصی بلدشو توضیح داده می‌شود.",
    ],
  },
  {
    id: "violations",
    number: "۰۷",
    title: "تخلفات و محدودیت استفاده",
    icon: <WarningOutlined />,
    paragraphs: [
      "در صورت مشاهده تخلف، گزارش کاربران یا نقض شرایط استفاده، بلدشو می‌تواند موضوع را بررسی کرده و متناسب با نوع تخلف، اقدامات لازم را انجام دهد.",
    ],
    items: [
      "ارسال اطلاعات جعلی یا گمراه‌کننده.",
      "ایجاد مزاحمت یا سوءاستفاده از اطلاعات سایر کاربران.",
      "انتشار محتوای غیرقانونی یا ناقض حقوق دیگران.",
      "استفاده از امکانات پلتفرم برای اهداف مغایر با قوانین.",
    ],
  },
  {
    id: "changes",
    number: "۰۸",
    title: "تغییر شرایط استفاده",
    icon: <SyncOutlined />,
    paragraphs: [
      "بلدشو ممکن است با توجه به توسعه خدمات، تغییر امکانات یا الزامات قانونی، شرایط استفاده را به‌روزرسانی کند.",
      "نسخه به‌روزشده از طریق همین صفحه در دسترس کاربران قرار می‌گیرد. ادامه استفاده از خدمات پس از اعمال تغییرات، تابع شرایط جدید خواهد بود.",
    ],
  },
];

function TermsPage() {
  const [activeSection, setActiveSection] = useState("general");

  useEffect(() => {
    const sections = termsSections
      .map((section) => document.getElementById(section.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-100px 0px -65% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navigate = useNavigate();

  return (
    <div className="terms-page">
      <header className="terms-page__header">
        <button
          type="button"
          className="support-page__back"
          onClick={() => navigate(-1)}
          aria-label="بازگشت"
        >
          <RightOutlined />
        </button>

        <div className="support-page__header-info">
          <Title level={4} className="terms-page__title">
            شرایط استفاده
          </Title>
          <Text className="terms-page__subtitle">
            قوانین و مقررات استفاده از خدمات بلدشو
          </Text>
        </div>
      </header>

      <main className="terms-page__content">
        <TermsNotice />

        <TermsNavigation
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />

        <div className="terms-page__sections">
          {termsSections.map((section) => (
            <TermsSection key={section.id} {...section} />
          ))}
        </div>

        <TermsSupport />

        <Text className="terms-page__footer">
          استفاده از خدمات بلدشو تابع شرایط و مقررات این صفحه است.
        </Text>
      </main>
    </div>
  );
}

export default TermsPage;
