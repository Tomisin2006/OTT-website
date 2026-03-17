import Explore from "@/component/Explore/Explore";
import Header from "@/component/Header/Header";
import Navbar from "@/component/Navbar/Navbar";
import Services from "@/component/Services/Services";
import Faqlist from "@/component/FAQ/faq";
import PlanCard from "@/component/Plan/Plan";
import Trial from "@/component/Trial/trial";
import Footer from "@/component/Footer/Footer";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-20 lg:gap-28">
      <Header />
      <Explore />
      <Services />
      <Faqlist />
      <PlanCard />
      <Trial />
      <Footer />
    </div>
  );
}