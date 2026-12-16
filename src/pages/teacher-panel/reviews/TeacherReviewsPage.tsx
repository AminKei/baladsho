import { Avatar, Card, Empty, Flex, List, Rate, Space, Typography } from "antd";

import { MessageOutlined, UserOutlined } from "@ant-design/icons";

import "./TeacherReviewsPage.css";

const { Text, Paragraph } = Typography;

interface TeacherReview {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
}

const mockReviews: TeacherReview[] = [
  {
    id: "1",
    name: "علی رضایی",
    rating: 5,
    date: "۱۴۰۴/۰۹/۱۸",
    comment:
      "تدریس بسیار عالی و منظم بود. تمام مباحث با مثال‌های کاربردی توضیح داده شدند و تجربه خیلی خوبی داشتم.",
  },
  {
    id: "2",
    name: "مریم احمدی",
    rating: 4,
    date: "۱۴۰۴/۰۹/۱۵",
    comment:
      "توضیحات کامل و قابل فهم بود. از شیوه تدریس و برخورد استاد رضایت داشتم.",
  },
  {
    id: "3",
    name: "محمد کریمی",
    rating: 5,
    date: "۱۴۰۴/۰۹/۱۰",
    comment:
      "استاد مسلط و خوش‌برخوردی هستند. کلاس کاملاً مطابق انتظاراتم پیش رفت.",
  },
];

function TeacherReviewsPage() {
  const averageRating =
    mockReviews.length > 0
      ? mockReviews.reduce((sum, review) => sum + review.rating, 0) /
        mockReviews.length
      : 0;

  return (
    <div className="teacher-reviews-page">
      <Card
        className="teacher-reviews-list"
        title={
          <Flex align="center" justify="space-between" gap={2}>
            <Space size={8}>
              <MessageOutlined />
              <Text strong>بازخورد هنرجویان</Text>
            </Space>

            <Text type="secondary" className="teacher-reviews-list__count">
              {mockReviews.length.toLocaleString("fa-IR")} نظر
            </Text>
          </Flex>
        }
      >
        {/* خلاصه امتیاز */}
        <Flex
          align="center"
          justify="space-between"
          className="teacher-reviews-rating"
        >
          <Flex vertical gap={5}>
            <Text type="secondary">میانگین امتیاز</Text>

            <Flex align="baseline" gap={5}>
              <Text strong className="teacher-reviews-rating__value">
                {averageRating.toFixed(1)}
              </Text>

              <Text type="secondary" className="teacher-reviews-rating__out-of">
                از ۵
              </Text>
            </Flex>
          </Flex>

          <Flex vertical align="end" gap={6}>
            <Rate disabled allowHalf value={averageRating} />
            <Text type="secondary" className="teacher-reviews-rating__caption">
              بر اساس {mockReviews.length.toLocaleString("fa-IR")} نظر
            </Text>
          </Flex>
        </Flex>

        {/* فهرست نظرات */}
        <List
          dataSource={mockReviews}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="هنوز نظری ثبت نشده است."
              />
            ),
          }}
          renderItem={(review) => (
            <List.Item className="teacher-review-item">
              <Card className="teacher-review-card">
                <Flex vertical gap={12}>
                  <Flex align="center" justify="space-between" gap={8}>
                    <Space size={10}>
                      <Avatar
                        src={review.avatar}
                        icon={<UserOutlined />}
                        size={44}
                      />

                      <Flex vertical gap={4}>
                        <Text strong>{review.name}</Text>

                        <Text
                          type="secondary"
                          className="teacher-review-card__date"
                        >
                          {review.date}
                        </Text>
                      </Flex>
                    </Space>

                    <Flex
                      align="center"
                      gap={5}
                      className="teacher-review-card__rating"
                    >
                      <Text strong>
                        {review.rating.toLocaleString("fa-IR")}
                      </Text>
                      <span>★</span>
                    </Flex>
                  </Flex>

                  <Paragraph className="teacher-review-card__comment">
                    {review.comment}
                  </Paragraph>
                </Flex>
              </Card>
            </List.Item>
          )}
        />
      </Card>

      {/* توضیح انتهای صفحه */}
      <Flex align="center" gap={8} className="teacher-reviews-note">
        <MessageOutlined />

        <Text type="secondary">
          نظرات هنرجویان در پروفایل عمومی شما نیز نمایش داده می‌شوند.
        </Text>
      </Flex>
    </div>
  );
}

export default TeacherReviewsPage;
