import AboutSection from "@/components/AboutSection";
import ComingSoon from "@/components/Comming-soon";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import NotifyBox from "@/components/NotifyBox";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ComingSoon />
      <NotifyBox />
      <Footer />
    </>
  );
}
