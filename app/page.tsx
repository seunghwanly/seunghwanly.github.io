import { PageChrome } from "@/components/page-chrome";
import { CareerSection } from "@/components/sections/career";
import { IdentitySection } from "@/components/sections/identity";
import { ProjectsSection } from "@/components/sections/projects";
import { career, identity, projects, site } from "@/lib/content";

const sections = [
  { id: "identity", label: identity.navLabel },
  { id: "career", label: career.navLabel },
  { id: "projects", label: projects.navLabel },
];

export default function HomePage() {
  return (
    <>
      <PageChrome navLabel={site.sectionNavLabel} sections={sections} toDark={site.themeToggle.toDark} toLight={site.themeToggle.toLight} />
      <main id="main-content">
        <IdentitySection nextId="career" />
        <CareerSection />
        <ProjectsSection />
      </main>
    </>
  );
}
