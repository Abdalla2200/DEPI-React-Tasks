import Footer from "./components/Footer";
import Header from "./components/Header";
import BestDeal from "./components/Home/BestDeal";
import ContactContent from "./components/Home/ContactContent";
import ContactSection from "./components/Home/ContactSection";
import FeaturedSection from "./components/Home/FeaturedSection";
import FunFact from "./components/Home/FunFact";
import MainBanner from "./components/Home/MainBanner";
import PropertiesSection from "./components/Home/PropertiesSection";
import VideoContent from "./components/Home/VideoContent";
import VideoSection from "./components/Home/VideoSection";
import SubHeader from "./components/SubHeader";
import { CartProvider } from "react-use-cart";

export default function App() {
  return (
    <CartProvider>
      <SubHeader />
      <Header />
      <MainBanner />
      <FeaturedSection />
      <VideoSection />
      <VideoContent />
      <FunFact />
      <BestDeal />
      <PropertiesSection />
      <ContactSection />
      <ContactContent />
      <Footer />
    </CartProvider>
  );
}
