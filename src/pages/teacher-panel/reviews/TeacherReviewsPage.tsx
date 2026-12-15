import { useState } from "react";
import { Avatar, Button, Card, Empty, Flex, Rate, Tag, Typography } from "antd";
import {
  ArrowRightOutlined,
  MessageOutlined,
  StarFilled,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";

import "./TeacherReviewsPage.css";

const { Title, Text, Paragraph } = Typography;

interface TeacherReview {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  status: "published" | "pending";
}

const mockReviews: TeacherReview[] = [
  {
    id: "1",
    name: "علی رضایی",
    rating: 5,
    date: "۱۴۰۴/۰۹/۱۸",
    comment:
      "تدریس بسیار عالی و منظم بود. تمام مباحث با مثال‌های کاربردی توضیح داده شدند و تجربه خیلی خوبی داشتم.",
    status: "published",
  },
  {
    id: "2",
    name: "مریم احمدی",
    rating: 4,
    date: "۱۴۰۴/۰۹/۱۵",
    comment:
      "توضیحات کامل و قابل فهم بود. از شیوه تدریس و برخورد استاد رضایت داشتم.",
    status: "published",
  },
  {
    id: "3",
    name: "محمد کریمی",
    rating: 5,
    date: "۱۴۰۴/۰۹/۱۰",
    comment:
      "استاد مسلط و خوش‌برخوردی هستند. کلاس کاملاً مطابق انتظاراتم پیش رفت.",
    status: "pending",
  },
];

function TeacherReviewsPage() {
  const navigate = useNavigate();

  const [reviews] = useState<TeacherReview[]>(mockReviews);
  const [filter, setFilter] = useState<"all" | "published" | "pending">("all");

  const filteredReviews = reviews.filter((review) => {
    if (filter === "all") return true;
    return review.status === filter;
  });

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const publishedCount = reviews.filter(
    (review) => review.status === "published",
  ).length;

  const pendingCount = reviews.filter(
    (review) => review.status === "pending",
  ).length;

  return (
    <div className="teacher-reviews-page">
      <Flex align="center" gap={12} className="teacher-reviews-page__header">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(ROUTES.TEACHER_DASHBOARD)}
        />

        <div>
          <Title level={4}>نظرات هنرجویان</Title>
          <Text type="secondary">
            نظرات و امتیازهایی که هنرجویان ثبت کرده‌اند
          </Text>
        </div>
      </Flex>

      <Card className="teacher-reviews-page__summary" bordered={false}>
        <div className="teacher-reviews-page__rating">
          <Title level={1}>{averageRating.toFixed(1)}</Title>
          <Rate disabled allowHalf value={averageRating} />
          <Text type="secondary">میانگین امتیاز از {reviews.length} نظر</Text>
        </div>

        <div className="teacher-reviews-page__summary-stats">
          <div>
            <Text type="secondary">کل نظرات</Text>
            <Title level={4}>{reviews.length}</Title>
          </div>

          <div>
            <Text type="secondary">منتشر شده</Text>
            <Title level={4}>{publishedCount}</Title>
          </div>

          <div>
            <Text type="secondary">در انتظار بررسی</Text>
            <Title level={4}>{pendingCount}</Title>
          </div>
        </div>
      </Card>

      <div className="teacher-reviews-page__section-header">
        <Title level={5}>همه نظرات</Title>
        <Text type="secondary">{filteredReviews.length} نظر</Text>
      </div>

      <Flex gap={8} wrap="wrap" className="teacher-reviews-page__filters">
        <Button
          size="small"
          type={filter === "all" ? "primary" : "default"}
          onClick={() => setFilter("all")}
        >
          همه
        </Button>

        <Button
          size="small"
          type={filter === "published" ? "primary" : "default"}
          onClick={() => setFilter("published")}
        >
          منتشر شده
        </Button>

        <Button
          size="small"
          type={filter === "pending" ? "primary" : "default"}
          onClick={() => setFilter("pending")}
        >
          در انتظار بررسی
        </Button>
      </Flex>

      <div className="teacher-reviews-page__list">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <Card
              key={review.id}
              className="teacher-review-card"
              bordered={false}
            >
              <Flex align="center" justify="space-between" gap={8}>
                <Flex align="center" gap={10}>
                  <Avatar
                    src={review.avatar}
                    icon={<UserOutlined />}
                    size={42}
                  />

                  <div>
                    <Text strong>{review.name}</Text>
                    <br />
                    <Text
                      type="secondary"
                      className="teacher-review-card__date"
                    >
                      {review.date}
                    </Text>
                  </div>
                </Flex>

                <Tag
                  color={review.status === "published" ? "success" : "warning"}
                >
                  {review.status === "published"
                    ? "منتشر شده"
                    : "در انتظار بررسی"}
                </Tag>
              </Flex>

              <div className="teacher-review-card__rating">
                <Rate disabled value={review.rating} />
                <Text type="secondary">{review.rating} از ۵</Text>
              </div>

              <Paragraph className="teacher-review-card__comment">
                {review.comment}
              </Paragraph>
            </Card>
          ))
        ) : (
          <Card bordered={false}>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="نظری در این بخش وجود ندارد"
            />
          </Card>
        )}
      </div>

      <div className="teacher-reviews-page__note">
        <MessageOutlined />
        <Text type="secondary">
          نظرات هنرجویان پس از بررسی در پروفایل عمومی شما نمایش داده می‌شوند.
        </Text>
      </div>
    </div>
  );
}

export default TeacherReviewsPage;
