
import { useState } from "react";
import { Button, Input } from "antd";
import {
  SearchOutlined,
  HeartFilled,
  FireFilled,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./HomeHero.css";

function HomeHero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (value = query) => {
    const normalizedQuery = value.trim();

    if (!normalizedQuery) return;

    navigate(
      `${ROUTES.SEARCH}?q=${encodeURIComponent(normalizedQuery)}`,
    );
  };

  const handleSuggestionClick = (value: string) => {
    setQuery(value);
    handleSearch(value);
  };

  return (
    <section className="home-hero" dir="rtl">
      <div className="home-hero__top">
        <span className="home-hero__welcome">
          {dictionary.home.welcome}
        </span>

        <button
          type="button"
          className="home-hero__favorites"
          onClick={() => navigate(ROUTES.FAVORITES)}
        >
          <HeartFilled />
          <span>{dictionary.home.favoriteShortcut}</span>
        </button>
      </div>

      <div className="home-hero__content">
        <h1 className="home-hero__title">
          {dictionary.home.heroTitle}
        </h1>

        <div className="home-hero__search">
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
            onClick={() => handleSearch()}
            aria-label={dictionary.common.search}
          />
        </div>

        <div className="home-hero__suggestions">
          <div className="home-hero__suggestions-label">
            <FireFilled />
            <span>{dictionary.home.popularSearches}</span>
          </div>

          <div className="home-hero__suggestions-list">
            {dictionary.home.searchSuggestions.map((item) => (
              <button
                type="button"
                key={item}
                className="home-hero__suggestion"
                onClick={() => handleSuggestionClick(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
