import SupportContactCard from "./components/SupportContactCard/SupportContactCard";
import SupportInfoCards from "./components/SupportInfoCards/SupportInfoCards";
import SupportFAQ from "./components/SupportFAQ/SupportFAQ";

import "./SupportPage.css";
import { dictionary } from "@/dictionaries";
import SectionNavigationHeader from "@/components/common/SectionNavigationHeader/SectionNavigationHeader";

function SupportPage() {
  return (
    <div className="support-page">
      <SectionNavigationHeader
        title={dictionary.common.support}
        description={`${dictionary.common.appName} برای هنرجویان و مدرسان `}
      />

      <main className="support-page__content">
        <SupportContactCard />

        <SupportInfoCards />

        <SupportFAQ />
      </main>
    </div>
  );
}

export default SupportPage;
