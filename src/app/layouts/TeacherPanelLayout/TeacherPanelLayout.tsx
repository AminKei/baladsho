import MobileContainer from "@/components/common/MobileContainer/MobileContainer";
import { Outlet } from "react-router-dom";
import "./TeacherPanelLayout.css";


function TeacherPanelLayout() {
  return (
    <MobileContainer>
      <main className="teacher-panel-layout">
        <Outlet />
      </main>
    </MobileContainer>
  );
}

export default TeacherPanelLayout;