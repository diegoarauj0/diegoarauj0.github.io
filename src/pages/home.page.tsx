import { PROJECTS, PROFILE_INFO, SKILL_CATEGORIES, SOCIAL_LINKS } from "../constants/portfolio.constant";
import { ProjectsSectionComponent } from "../components/projectsSection/projectsSection.component";
import { SkillsSectionComponent } from "../components/skillsSection/skillsSection.component";
import { SocialSectionComponent } from "../components/socialSection/socialSection.component";
import { HeroSectionComponent } from "../components/heroSection/heroSection.component";
import { HeaderComponent } from "../components/header/header.component";
import * as S from "./home.styled";

export function HomePage() {
  return (
    <S.PageShell>
      <HeaderComponent handle={PROFILE_INFO.HANDLE} />

      <S.MainContent>
        <HeroSectionComponent profile={PROFILE_INFO} />
        <SkillsSectionComponent categories={SKILL_CATEGORIES} />
        <SocialSectionComponent socialLinks={SOCIAL_LINKS} />
        <ProjectsSectionComponent projects={PROJECTS} />
      </S.MainContent>
    </S.PageShell>
  );
}
