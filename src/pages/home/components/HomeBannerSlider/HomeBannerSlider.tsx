import { useRef, useState } from "react";
import { Carousel, Button, Flex, Typography } from "antd";
import type { CarouselRef } from "antd/es/carousel";
import { ArrowLeftOutlined, CheckCircleFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";
import { ROUTES } from "@/app/router/paths";

import "./HomeBannerSlider.css";

const { Title, Paragraph, Text } = Typography;

const banners = [
  {
    id: 1,
    title: dictionary.home.banner.firstTitle,
    description: dictionary.home.banner.firstDescription,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4MhRj6NNtblGe3y-MTpx7FFFvjD3jK2Vm6daMqwrDrMD9ihR7umoa1KY&s=10",
  },
  {
    id: 2,
    title: dictionary.home.banner.secondTitle,
    description: dictionary.home.banner.secondDescription,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7mZgsioHB7hpgYv_S7ngFBehalCzqH48RDJiK2LYlHg&s=10",
  },
  {
    id: 3,
    title: dictionary.home.banner.thirdTitle,
    description: dictionary.home.banner.thirdDescription,
    image:
      "https://static.cdn.asset.aparat.com/avt/70517464-1571-l__8519.jpg?width=900&quality=90&secret=TkBEqR8dtuTeiyf74gV6Lw",
  },
];

function HomeBannerSlider() {
  const navigate = useNavigate();
  const carouselRef = useRef<CarouselRef>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="home-banner" dir="rtl">
      <Carousel
        ref={carouselRef}
        autoplay
        autoplaySpeed={4500}
        dots={false}
        afterChange={setActiveSlide}
      >
        {banners.map((banner) => (
          <div key={banner.id}>
            <Flex
              vertical
              justify="center"
              className="home-banner__slide"
              style={{
                backgroundImage: banner.image
                  ? `linear-gradient(90deg, rgb(8 39 32 / 35%), rgb(8 39 32 / 75%)), url("${banner.image}")`
                  : "linear-gradient(110deg, #315c50, #102f29)",
              }}
            >
              <Flex align="center" gap={5} className="home-banner__badge">
                <CheckCircleFilled />
                <Text>{dictionary.home.badge}</Text>
              </Flex>

              <Flex
                vertical
                align="flex-start"
                className="home-banner__content"
              >
                <Title level={4} className="home-banner__title">
                  {banner.title}
                </Title>

                <Paragraph className="home-banner__description">
                  {banner.description}
                </Paragraph>

                <Button
                  className="home-banner__button"
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate(ROUTES.SEARCH)}
                >
                  {dictionary.home.banner.action}
                </Button>
              </Flex>

              <Flex align="center" gap={4} className="home-banner__indicators">
                {banners.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`اسلاید ${index + 1}`}
                    aria-current={activeSlide === index ? "true" : undefined}
                    className={`home-banner__indicator ${
                      activeSlide === index
                        ? "home-banner__indicator--active"
                        : ""
                    }`}
                    onClick={() => carouselRef.current?.goTo(index)}
                  />
                ))}
              </Flex>
            </Flex>
          </div>
        ))}
      </Carousel>
    </section>
  );
}

export default HomeBannerSlider;
