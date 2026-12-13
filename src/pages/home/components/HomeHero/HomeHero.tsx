import { useState } from "react";
import { Button, Flex, Input, Typography } from "antd";
import { SearchOutlined, HeartFilled, FireFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./HomeHero.css";

const { Title, Text } = Typography;

function HomeHero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (value = query) => {
    const normalizedQuery = value.trim();

    if (!normalizedQuery) return;

    navigate(`${ROUTES.SEARCH}?q=${encodeURIComponent(normalizedQuery)}`);
  };

  const handleSuggestionClick = (value: string) => {
    setQuery(value);
    handleSearch(value);
  };

  return (
    <section className="home-hero" dir="rtl">
      <Flex
        align="center"
        justify="space-between"
        gap={10}
        className="home-hero__top"
      >
        <Text className="home-hero__welcome">{dictionary.home.welcome}</Text>

        <Button
          type="default"
          icon={<HeartFilled />}
          className="home-hero__favorites"
          onClick={() => navigate(ROUTES.FAVORITES)}
        >
          {dictionary.home.favoriteShortcut}
        </Button>
      </Flex>

      <Flex vertical gap={14} className="home-hero__content">
        <Title level={1} className="home-hero__title">
          {dictionary.home.heroTitle}
        </Title>

        <Flex align="center" gap={7} className="home-hero__search">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onPressEnter={() => handleSearch()}
            placeholder={dictionary.home.searchPlaceholder}
            prefix={<SearchOutlined />}
            allowClear
            className="home-hero__input"
          />

          <Button
            type="primary"
            icon={<SearchOutlined />}
            className="home-hero__search-button"
            aria-label={dictionary.home.searchPlaceholder}
            onClick={() => handleSearch()}
          />
        </Flex>

        <Flex align="center" gap={7} className="home-hero__suggestions">
          <Flex align="center" gap={3} className="home-hero__suggestions-label">
            <FireFilled />
            <Text>{dictionary.home.popularSearches}</Text>
          </Flex>

          <Flex align="center" gap={6} className="home-hero__suggestions-list">
            {dictionary.home.searchSuggestions.map((item) => (
              <Button
                key={item}
                type="default"
                className="home-hero__suggestion"
                onClick={() => handleSuggestionClick(item)}
              >
                {item}
              </Button>
            ))}
          </Flex>
        </Flex>
      </Flex>
    </section>
  );
}

export default HomeHero;
