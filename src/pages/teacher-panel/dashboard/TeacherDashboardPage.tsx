import { Avatar, Button, Card, Col, Row, Tag, Typography } from "antd";
import {
  UserOutlined,
  EditOutlined,
  StarOutlined,
  ReadOutlined,
  FileTextOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import TeacherDashboardCard from "@/pages/teacher-panel/components/TeacherDashboardCard/TeacherDashboardCard";
import { ROUTES } from "@/app/router/paths";

import "./TeacherDashboardPage.css";

const { Title, Text } = Typography;

const dashboardItems = [
  {
    title: "مدیریت پروفایل",
    description: "ویرایش اطلاعات و معرفی شما",
    icon: <EditOutlined />,
    path: ROUTES.TEACHER_PROFILE_MANAGEMENT,
  },
  {
    title: "نظرات هنرجویان",
    description: "مشاهده بازخوردها و نظرات",
    icon: <StarOutlined />,
    path: ROUTES.TEACHER_REVIEWS,
  },
  {
    title: "مدارک و مستندات",
    description: "مدیریت مدارک ثبت‌شده",
    icon: <FileTextOutlined />,
    path: ROUTES.TEACHER_DOCUMENTS,
  },
  {
    title: "تنظیمات حساب",
    description: "تنظیمات حساب کاربری مدرس",
    icon: <SettingOutlined />,
    path: ROUTES.TEACHER_SETTINGS,
  },
];

function TeacherDashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="teacher-dashboard">
      <div className="teacher-dashboard__header">
        <div>
          <Text className="teacher-dashboard__eyebrow">پنل اختصاصی مدرس</Text>
          <Title level={3}>داشبورد</Title>
        </div>

        <Avatar
          size={46}
          icon={<UserOutlined />}
          className="teacher-dashboard__avatar"
        />
      </div>

      <Card className="teacher-dashboard__profile" bordered={false}>
        <div className="teacher-dashboard__profile-content">
          <Avatar size={58} icon={<UserOutlined />} />

          <div className="teacher-dashboard__profile-info">
            <Text strong>مدرس عزیز</Text>
            <Text type="secondary">به پنل مدرس بلدشو خوش آمدید.</Text>
            <Tag color="processing">در انتظار تکمیل اطلاعات</Tag>
          </div>
        </div>

        <Button
          type="primary"
          block
          icon={<EditOutlined />}
          onClick={() => navigate(ROUTES.TEACHER_PROFILE_MANAGEMENT)}
        >
          تکمیل پروفایل
        </Button>
      </Card>

      <div className="teacher-dashboard__section-header">
        <Title level={4}>مدیریت حساب</Title>
        <Text type="secondary">بخش‌های مختلف پنل خود را مدیریت کنید.</Text>
      </div>

      <Row gutter={[12, 12]}>
        {dashboardItems.map((item) => (
          <Col span={12} key={item.path}>
            <TeacherDashboardCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              onClick={() => navigate(item.path)}
            />
          </Col>
        ))}
      </Row>

      <Card className="teacher-dashboard__guide" bordered={false}>
        <div className="teacher-dashboard__guide-icon">
          <ReadOutlined />
        </div>

        <div>
          <Text strong>راهنمای فعالیت در بلدشو</Text>
          <Text type="secondary">
            برای آشنایی با امکانات و قوانین فعالیت مدرسین، راهنما را مطالعه
            کنید.
          </Text>
        </div>
      </Card>
    </div>
  );
}

export default TeacherDashboardPage;
