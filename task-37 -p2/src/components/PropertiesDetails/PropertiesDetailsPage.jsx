import Footer from "../Footer";
import Header from "../Header";
import SubHeader from "../SubHeader";
import BestDealSection from "./BestDealSection";
import PropertiesDetailsHeading from "./PropertiesDetailsHeading";
import SinglePropertiy from "./SinglePropertiy";

export default function PropertiesDetailsPage() {
  return (
    <div>
      <SubHeader />
      <Header />
      <PropertiesDetailsHeading />
      <SinglePropertiy />
      <BestDealSection />
      <Footer />
    </div>
  );
}
