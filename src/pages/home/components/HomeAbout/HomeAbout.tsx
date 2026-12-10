
import type { ReactNode } from "react";
import {
  SearchOutlined,
  UserAddOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./HomeAbout.css";

const featureIcons: Record<string, ReactNode> = {
  discovery: <SearchOutlined />,
  profile: <UserAddOutlined />,
  variety: <UserAddOutlined />,
  communication: <PhoneOutlined />,
};

function HomeAbout() {
  const content = dictionary.home.about;

  return (
    <section className="home-about" dir="rtl">
      <div className="home-about__header">
        <h3 className="home-about__title">{content.title}</h3>

        <span className="home-about__badge">
          {dictionary.home.wayCount}
        </span>
      </div>

      <div className="home-about__steps">
        {content.features.map((feature) => (
          <div className="home-about__step" key={feature.id}>
            <div className="home-about__icon">
              {featureIcons[feature.id] ?? <SearchOutlined />}
            </div>

            <div className="home-about__content">
              <h4 className="home-about__step-title">
                {feature.title}
              </h4>

              <p className="home-about__description">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HomeAbout;
