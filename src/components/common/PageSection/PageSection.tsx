import type { ReactNode } from "react";

import "./PageSection.css";

interface PageSectionProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

function PageSection({
  title,
  description,
  action,
  children,
  className = "",
}: PageSectionProps) {
  return (
    <section className={`page-section ${className}`}>
      {(title || description || action) && (
        <div className="page-section__header">
          <div className="page-section__heading"></div>

          {action && <div className="page-section__action">{action}</div>}
        </div>
      )}

      <div className="page-section__content">{children}</div>
    </section>
  );
}

export default PageSection;
