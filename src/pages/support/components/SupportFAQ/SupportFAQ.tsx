import { useState } from "react";
import { Collapse, Tabs, Typography } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

import "./SupportFAQ.css";
import { dictionary } from "@/dictionaries";

const { Text } = Typography;

const studentQuestions = [
  {
    key: "student-1",
    label: "چطور می‌توانم یک مدرس مناسب پیدا کنم؟",
    children: (
      <p>
        از بخش جستجوی مدرسان می‌توانید بر اساس دسته‌بندی، تخصص و شهر، مدرس
        موردنظر خود را پیدا کرده و پروفایل او را مشاهده کنید.
      </p>
    ),
  },
  {
    key: "student-2",
    label: "چطور شماره تماس مدرس را مشاهده کنم؟",
    children: (
      <p>
        برای مشاهده شماره تماس مدرس، ابتدا باید وارد حساب کاربری هنرجویی خود
        شوید. سپس از صفحه پروفایل مدرس می‌توانید شماره تماس را مشاهده کنید.
      </p>
    ),
  },
  {
    key: "student-3",
    label: "چطور یک مدرس را به علاقه‌مندی‌ها اضافه کنم؟",
    children: (
      <p>
        با انتخاب آیکون قلب در کارت یا صفحه پروفایل مدرس، می‌توانید او را به
        فهرست علاقه‌مندی‌های خود اضافه کنید.
      </p>
    ),
  },
  {
    key: "student-4",
    label: "آیا می‌توانم نظر خود را درباره یک مدرس ثبت کنم؟",
    children: (
      <p>
        امکان ثبت نظر برای مدرسان از طریق حساب کاربری هنرجویی در نظر گرفته شده
        است. نظرات به تجربه واقعی هنرجویان مربوط می‌شوند.
      </p>
    ),
  },
  {
    key: "student-5",
    label: "اگر در استفاده از بلدشو مشکلی داشتم چه کار کنم؟",
    children: (
      <p>
        می‌توانید از طریق اطلاعات تماس همین صفحه با تیم پشتیبانی بلدشو ارتباط
        برقرار کنید.
      </p>
    ),
  },
];

const teacherQuestions = [
  {
    key: "teacher-1",
    label: "چطور می‌توانم در بلدشو مدرس شوم؟",
    children: (
      <p>
        از بخش ثبت‌نام مدرس وارد فرایند ساخت حساب شوید و اطلاعات و مدارک
        موردنیاز خود را تکمیل کنید.
      </p>
    ),
  },
  {
    key: "teacher-2",
    label: "چطور اطلاعات پروفایل خود را ویرایش کنم؟",
    children: (
      <p>
        پس از ورود به پنل مدرس، از بخش داشبورد و گزینه ویرایش اطلاعات مدرس
        می‌توانید اطلاعات پروفایل خود را تغییر دهید.
      </p>
    ),
  },
  {
    key: "teacher-3",
    label: "مدارک مدرس از کجا قابل مدیریت هستند؟",
    children: (
      <p>
        در پنل مدرس وارد تب مدارک شوید. در این بخش می‌توانید مدارک موردنیاز را
        بارگذاری و مدیریت کنید.
      </p>
    ),
  },
  {
    key: "teacher-4",
    label: "چطور می‌توانم نظرات هنرجویان را ببینم؟",
    children: (
      <p>
        از طریق تب نظرات در پنل مدرس می‌توانید بازخوردهای ثبت‌شده توسط هنرجویان
        را مشاهده کنید.
      </p>
    ),
  },
  {
    key: "teacher-5",
    label: "اگر برای پنل مدرس مشکلی پیش آمد چه کار کنم؟",
    children: (
      <p>
        می‌توانید از طریق راه‌های ارتباطی بخش پشتیبانی، مشکل خود را با تیم
        پشتیبانی بلدشو در میان بگذارید.
      </p>
    ),
  },
];

function SupportFAQ() {
  const [activeTab, setActiveTab] = useState("students");

  const tabItems = [
    {
      key: "students",
      label: (
        <span className="support-faq__tab-label">
          {dictionary.common.students}
        </span>
      ),
      children: (
        <Collapse
          className="support-faq__collapse"
          items={studentQuestions}
          bordered={false}
          expandIconPosition="end"
        />
      ),
    },
    {
      key: "teachers",
      label: (
        <span className="support-faq__tab-label">
          {dictionary.common.teachers}
        </span>
      ),
      children: (
        <Collapse
          className="support-faq__collapse"
          items={teacherQuestions}
          bordered={false}
          expandIconPosition="end"
        />
      ),
    },
  ];

  return (
    <section className="support-faq">
      <div className="support-faq__heading">
        <div className="support-faq__heading-icon">
          <QuestionCircleOutlined />
        </div>

        <div className="support-faq__heading-text">
          <Text className="support-faq__title">
            {dictionary.support.moreQuestions}
          </Text>

          <Text className="support-faq__description">
            {dictionary.support.findeAnswer}
          </Text>
        </div>
      </div>

      <Tabs
        className="support-faq__tabs"
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        centered
      />
    </section>
  );
}

export default SupportFAQ;
