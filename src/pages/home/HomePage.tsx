import BecomeTeacher from "./components/BecomeTeacher/BecomeTeacher";
import HomeAbout from "./components/HomeAbout/HomeAbout";
import HomeBannerSlider from "./components/HomeBannerSlider/HomeBannerSlider";
import HomeFooter from "./components/HomeFooter/HomeFooter";
import HomeHero from "./components/HomeHero/HomeHero";
import NewTeachers from "./components/NewTeachers/NewTeachers";
import PlatformStats from "./components/PlatformStats/PlatformStats";
import PopularCategories from "./components/PopularCategories/PopularCategories";
import TopTeachers from "./components/TopTeachers/TopTeachers";

function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeBannerSlider />
      <PopularCategories />
      <TopTeachers />
      <PlatformStats />
      <NewTeachers />
      <BecomeTeacher />
      <HomeAbout />
      <HomeFooter />
    </main>
  );
}

export default HomePage;
