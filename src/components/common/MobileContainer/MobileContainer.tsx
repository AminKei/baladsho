import type { ReactNode } from "react";
import "./MobileContainer.css";
interface MobileContainerProps {
  children: ReactNode;
}

function MobileContainer({ children }: MobileContainerProps) {
  return (
    <div className="mobile-container">
      {children}
    </div>
  );
}

export default MobileContainer;