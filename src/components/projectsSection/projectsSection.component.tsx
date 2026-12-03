import { useState } from "react";
import { RetroWindowComponent } from "../retroWindow/retroWindow.component";
import type { InterfaceProjectItem, ProjectCategoryType } from "../../types/portfolio.type";
import * as S from "./projectsSection.styled";

interface InterfaceProjectsSectionProps {
  projects: InterfaceProjectItem[];
}

const CATEGORY_OPTIONS: Array<{
  value: ProjectCategoryType;
  label: string;
}> = [
  { value: "todos", label: "Todos" },
  { value: "web", label: "Web" },
  { value: "backend", label: "Back-end" },
  { value: "ferramentas", label: "Ferramentas" },
];

export function ProjectsSectionComponent({ projects }: InterfaceProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryType>("todos");

  const availableCategoryOptions = CATEGORY_OPTIONS.filter(
    (option) => option.value === "todos" || projects.some((project) => project.CATEGORY === option.value),
  );

  const filteredProjects =
    selectedCategory === "todos" ? projects : projects.filter((project) => project.CATEGORY === selectedCategory);

  return (
    <RetroWindowComponent
      id="projetos"
      title="[03] PROJETOS.DIR"
      rightLabel={`${filteredProjects.length}/${projects.length} REGISTROS`}
      $accent="secondary"
    >
      <S.TopToolbar>
        <S.SectionIntro>
          Projetos pessoais desenvolvidos. Cada cartão possui acesso direto ao repositório e visualização online
          quando disponível.
        </S.SectionIntro>

        <S.FilterGroup role="group" aria-label="Filtrar projetos por categoria">
          {availableCategoryOptions.map((option) => (
            <S.FilterButton
              key={option.value}
              type="button"
              $isActive={selectedCategory === option.value}
              onClick={() => setSelectedCategory(option.value)}
            >
              {option.label}
            </S.FilterButton>
          ))}
        </S.FilterGroup>
      </S.TopToolbar>

      <S.ProjectsGrid>
        {filteredProjects.map((project) => {
          const hasLiveLink = Boolean(project.LIVE_URL);

          return (
            <S.ProjectCard key={project.ID}>
              <div>
                <S.CardTopMeta>
                  <S.ProjectCode>{project.CODE}</S.ProjectCode>
                  <S.MetaRight>
                    {project.IS_PLACEHOLDER ? <S.PlaceholderBadge>[PLACEHOLDER]</S.PlaceholderBadge> : null}
                    {project.YEAR ? <S.YearLabel>{project.YEAR}</S.YearLabel> : null}
                  </S.MetaRight>
                </S.CardTopMeta>

                <S.ProjectTitle>{project.TITLE}</S.ProjectTitle>
                <S.ProjectDescription>{project.DESCRIPTION}</S.ProjectDescription>

                <S.TechList aria-label="Tecnologias utilizadas">
                  {project.TECHNOLOGIES.map((tech) => (
                    <S.TechBadge key={tech}>{tech}</S.TechBadge>
                  ))}
                </S.TechList>
              </div>

              <S.ActionFooter $hasLiveLink={hasLiveLink}>
                {project.LIVE_URL ? (
                  <S.ProjectActionLink href={project.LIVE_URL} target="_blank" rel="noopener noreferrer" $variant="live">
                    Visualizar ↗
                  </S.ProjectActionLink>
                ) : null}
                <S.ProjectActionLink
                  href={project.REPOSITORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  $variant="repository"
                >
                  Repositório &lt;/&gt;
                </S.ProjectActionLink>
              </S.ActionFooter>
            </S.ProjectCard>
          );
        })}
      </S.ProjectsGrid>
    </RetroWindowComponent>
  );
}
