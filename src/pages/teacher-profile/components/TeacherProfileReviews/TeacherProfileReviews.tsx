import { Avatar, Card, Empty, Progress, Rate, Typography } from "antd";
import { UserOutlined, StarFilled } from "@ant-design/icons";

import type { TeacherProfileReview } from "@/features/teachers/types/teacher-public-profile.types";
import { dictionary } from "@/dictionaries";

import "./TeacherProfileReviews.css";

const { Text, Title, Paragraph } = Typography;

interface TeacherProfileReviewsProps {
  reviews?: TeacherProfileReview[];
  rating?: number;
  reviewsCount?: number;
}

function TeacherProfileReviews({
  reviews = [],
  rating = 0,
  reviewsCount = 0,
}: TeacherProfileReviewsProps) {
  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter(
      (review) => Math.round(review.rating) === star,
    ).length;

    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;

    return {
      star,
      count,
      percentage,
    };
  });

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("fa-IR");
  };

  return (
    <section className="teacher-profile-reviews" dir="rtl">
      <div className="teacher-profile-reviews__heading">
        <div>
          <Title level={5} className="teacher-profile-reviews__title">
            {dictionary.teacher.profile.reviewsTitle}
          </Title>

          <Text className="teacher-profile-reviews__subtitle">
            {reviewsCount.toLocaleString("fa-IR")}{" "}
            {dictionary.teacher.profile.reviewsCount}
          </Text>
        </div>
      </div>

      <Card bordered={false} className="teacher-profile-reviews__summary">
        <div className="teacher-profile-reviews__summary-main">
          <div className="teacher-profile-reviews__average">
            <strong>
              {rating.toLocaleString("fa-IR", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </strong>

            <Rate disabled allowHalf value={rating} />

            <Text className="teacher-profile-reviews__average-caption">
              {dictionary.teacher.profile.averageRating}
            </Text>
          </div>

          <div className="teacher-profile-reviews__distribution">
            {ratingDistribution.map((item) => (
              <div
                className="teacher-profile-reviews__distribution-row"
                key={item.star}
              >
                <span className="teacher-profile-reviews__star-label">
                  {item.star.toLocaleString("fa-IR")}
                  <StarFilled />
                </span>

                <Progress
                  percent={item.percentage}
                  showInfo={false}
                  strokeWidth={7}
                  trailColor="var(--app-surface-secondary)"
                  strokeColor="var(--app-primary)"
                />

                <span className="teacher-profile-reviews__distribution-count">
                  {item.count.toLocaleString("fa-IR")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {reviews.length > 0 ? (
        <div className="teacher-profile-reviews__slider">
          <div className="teacher-profile-reviews__track">
            {reviews.map((review) => (
              <Card
                key={review.id}
                bordered={false}
                className="teacher-profile-reviews__card"
              >
                <div className="teacher-profile-reviews__card-header">
                  <div className="teacher-profile-reviews__user">
                    <Avatar
                      src={review.userAvatar}
                      icon={!review.userAvatar && <UserOutlined />}
                      size={40}
                    />

                    <div className="teacher-profile-reviews__user-info">
                      <Text strong>{review.userName}</Text>

                      <Text className="teacher-profile-reviews__date">
                        {formatDate(review.createdAt)}
                      </Text>
                    </div>
                  </div>

                  <div className="teacher-profile-reviews__review-rating">
                    <Rate
                      disabled
                      value={review.rating}
                      className="teacher-profile-reviews__stars"
                    />
                  </div>
                </div>

                <Paragraph className="teacher-profile-reviews__comment">
                  {review.comment}
                </Paragraph>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <Card bordered={false} className="teacher-profile-reviews__empty">
          <Empty description={dictionary.teacher.profile.noReviews} />
        </Card>
      )}
    </section>
  );
}

export default TeacherProfileReviews;
