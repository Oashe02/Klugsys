import HeroSection from "@/components/homepage/heroSection";
import IntroductionSection from "@/components/homepage/introduction";
import CoreCapabilitiesSection from "@/components/homepage/servicesCard";
import { AIVoiceAssistant } from "@/components/homepage/ai-voice-assistant";
import CaraouselService from "@/components/homepage/carousel-service";
import KlugsysDifference from "@/components/homepage/difference-section";
import VideoWithGradient from "@/components/homepage/video-with-gradient";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <HeroSection />
      <IntroductionSection />
      <CoreCapabilitiesSection />
      <AIVoiceAssistant />
      <CaraouselService />
      <KlugsysDifference />
    </div>
  );
}
