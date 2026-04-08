import CalendarLayout from "@/components/CalendarLayout";
import HeroSection from "@/components/HeroSection";
import CalendarGrid from "@/components/CalendarGrid";
import Notes from "@/components/Notes";

export default function Home() {
  return (
      <CalendarLayout>
        <HeroSection />
        <CalendarGrid />
        <Notes />
      </CalendarLayout>
  );
}