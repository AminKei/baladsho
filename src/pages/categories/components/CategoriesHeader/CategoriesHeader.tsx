
import PageHeader from "@/components/common/PageHeader/PageHeader";
import { dictionary } from "@/dictionaries";

function CategoriesHeader() {
  return (
    <PageHeader
      title={dictionary.categories.title}
      description={dictionary.categories.description}
    />
  );
}

export default CategoriesHeader;
