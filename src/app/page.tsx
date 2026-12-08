import {
  CraftSection,
  HeroSection,
  LabSection,
  ProjectSection,
} from "@/features/home";
import { pageAlternates } from "@/shared/lib/page-alternates";

export const metadata = {
  alternates: pageAlternates("/"),
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <LabSection />
      <CraftSection />
      <ProjectSection />
    </>
  );
}
