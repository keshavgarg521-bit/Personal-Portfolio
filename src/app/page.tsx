import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CompetitiveSection } from "@/components/sections/CompetitiveSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { getCodolioStats } from "@/lib/codolio";

export default async function HomePage() {
  const codolio = await getCodolioStats();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection totalSolved={codolio.totalSolved} />
        <AboutSection totalSolved={codolio.totalSolved} />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <CompetitiveSection codolio={codolio} />
      </main>
      <ContactSection />
    </>
  );
}
