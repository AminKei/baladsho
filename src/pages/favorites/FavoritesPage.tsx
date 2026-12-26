import { useNavigate } from "react-router-dom";
import { Button, Empty, Flex, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import useFavoritesStore from "@/features/favorites/store/favorites.store";
import { ROUTES } from "@/app/router/paths";

import FavoriteTeacherCard from "./components/FavoriteTeacherCard/FavoriteTeacherCard";

import "./FavoritesPage.css";
import SectionNavigationHeader from "@/components/common/SectionNavigationHeader/SectionNavigationHeader";
import { dictionary } from "@/dictionaries";

const { Text } = Typography;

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
        <SectionNavigationHeader
          title={"علاقه‌مندی‌های من"}
          description={`${favorites.length.toLocaleString("fa-IR")} مدرس های ذخیره شده`}
        />

        {favorites.length > 0 && (
          <Button
            type="text"
            size="small"
            className="favorites-page__clear"
            onClick={clearFavorites}
          >
            {dictionary.favorites.removeAll}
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
                <Text strong>{dictionary.favorites.untilNotTeacher}</Text>
                <Text type="secondary">
                  {dictionary.favorites.findeTeacherAdded}
                </Text>
              </Flex>
            }
          />

          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={handleExplore}
          >
            {dictionary.favorites.seeTeachers}
          </Button>
        </Flex>
      )}
    </div>
  );
}

export default FavoritesPage;
