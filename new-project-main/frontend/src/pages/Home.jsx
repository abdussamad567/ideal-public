import { Hero } from "../components/home/Hero";
import { Stats } from "../components/home/Stats";
import { AboutPreview } from "../components/home/AboutPreview";
import { AcademicHighlights } from "../components/home/AcademicHighlights";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { FacilitiesShowcase } from "../components/home/FacilitiesShowcase";
import { AdmissionsTimeline } from "../components/home/AdmissionsTimeline";
import { StudentLifeGrid } from "../components/home/StudentLifeGrid";
import { HallOfFame } from "../components/home/HallOfFame";
import { PrincipalMessage } from "../components/home/PrincipalMessage";
import { Testimonials } from "../components/home/Testimonials";
import { NewsSection } from "../components/home/NewsSection";
import { GalleryPreview } from "../components/home/GalleryPreview";
import { ContactStrip } from "../components/home/ContactStrip";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <Stats />
      <AboutPreview />
      <AcademicHighlights />
      <WhyChooseUs />
      <FacilitiesShowcase />
      <AdmissionsTimeline />
      <StudentLifeGrid />
      <HallOfFame />
      <PrincipalMessage />
      <Testimonials />
      <NewsSection />
      <GalleryPreview />
      <ContactStrip />
    </div>
  );
}
