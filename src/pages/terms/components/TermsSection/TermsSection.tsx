import { Typography } from "antd";
import type { ReactNode } from "react";

import "./TermsSection.css";

const { Text, Paragraph } = Typography;

export interface TermsSectionProps {
  id: string;
  number: string;
  title: string;
  icon: ReactNode;
  paragraphs: string[];
  items?: string[];
}

function TermsSection({
  id,
  number,
  title,
  icon,
  paragraphs,
  items,
}: TermsSectionProps) {
  return (
    <section id={id} className="terms-section" aria-labelledby={`${id}-title`}>
      <div className="terms-section__header">
        <div className="terms-section__number">{number}</div>

        <div className="terms-section__icon">{icon}</div>

        <div className="terms-section__heading">
          <Text id={`${id}-title`} className="terms-section__title">
            {title}
          </Text>
        </div>
      </div>

      <div className="terms-section__content">
        {paragraphs.map((paragraph, index) => (
          <Paragraph
            className="terms-section__paragraph"
            key={`${id}-paragraph-${index}`}
          >
            {paragraph}
          </Paragraph>
        ))}

        {items && items.length > 0 && (
          <ul className="terms-section__list">
            {items.map((item, index) => (
              <li key={`${id}-item-${index}`}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default TermsSection;
