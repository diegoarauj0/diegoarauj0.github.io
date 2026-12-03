import { RetroWindowComponent } from "../retroWindow/retroWindow.component";
import type { InterfaceSkillCategory } from "../../types/portfolio.type";
import * as S from "./skillsSection.styled";

interface InterfaceSkillsSectionProps {
  categories: InterfaceSkillCategory[];
}

export function SkillsSectionComponent({ categories }: InterfaceSkillsSectionProps) {
  return (
    <RetroWindowComponent id="conhecimentos" title="[01] CONHECIMENTOS.BIN" rightLabel={`${categories.length} MÓDULOS`}>
      <S.SectionIntro>
        Tecnologias, linguagens e práticas que utilizo no desenvolvimento de interfaces, serviços e infraestrutura.
      </S.SectionIntro>

      <S.CategoriesGrid>
        {categories.map((category) => (
          <S.CategoryCard key={category.ID}>
            <S.CategoryHeader>
              <S.CategoryTitle>{category.TITLE}</S.CategoryTitle>
              <S.CategoryCode>{category.CODE}</S.CategoryCode>
            </S.CategoryHeader>

            <S.SkillList>
              {category.ITEMS.map((skill) => (
                <S.SkillTag key={skill}>{skill}</S.SkillTag>
              ))}
            </S.SkillList>
          </S.CategoryCard>
        ))}
      </S.CategoriesGrid>
    </RetroWindowComponent>
  );
}
