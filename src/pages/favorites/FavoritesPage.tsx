import { useNavigate } from "react-router-dom";
import { Button, Empty, Flex, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import useFavoritesStore from "@/features/favorites/store/favorites.store";
import { ROUTES } from "@/app/router/paths";

import FavoriteTeacherCard from "./components/FavoriteTeacherCard/FavoriteTeacherCard";

import "./FavoritesPage.css";

const { Title, Text } = Typography;

function FavoritesPage() {
  const navigate = useNavigate();

  const favorites = useFavoritesStore((state) => state.favorites);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  const handleTeacherClick = (teacherId: string) => {
    navigate(ROUTES.TEACHER_PROFILE.replace(":id", teacherId));
  };

  const handleExplore = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <div className="favorites-page" dir="rtl">
      <Flex className="favorites-page__header" align="center" justify="between">
        <Flex vertical gap={3}>
          <Title level={5} className="favorites-page__title">
            علاقه‌مندی‌های من
          </Title>

          <Text className="favorites-page__count">
            {favorites.length.toLocaleString("fa-IR")} مدرس ذخیره‌شده
          </Text>
        </Flex>

        {favorites.length > 0 && (
          <Button
            type="text"
            size="small"
            className="favorites-page__clear"
            onClick={clearFavorites}
          >
            پاک کردن همه
          </Button>
        )}
      </Flex>

      {favorites.length > 0 ? (
        <>
          <Flex vertical gap={12} className="favorites-page__list">
            {favorites.map((teacher) => (
              <FavoriteTeacherCard
                key={teacher.id}
                teacher={teacher}
                onClick={handleTeacherClick}
                onRemove={removeFavorite}
              />
            ))}
          </Flex>
        </>
      ) : (
        <Flex
          vertical
          align="center"
          justify="center"
          className="favorites-page__empty"
        >
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <Flex vertical gap={5} align="center">
                <Text strong>هنوز مدرسی ذخیره نکرده‌ای</Text>
                <Text type="secondary">
                  مدرس‌های موردعلاقه‌ات را پیدا کن و به این لیست اضافه کن.
                </Text>
              </Flex>
            }
          />

          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={handleExplore}
          >
            مشاهده مدرس‌ها
          </Button>
        </Flex>
      )}
    </div>
  );
}

export default FavoritesPage;
