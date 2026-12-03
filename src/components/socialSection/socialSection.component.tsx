import { RetroWindowComponent } from "../retroWindow/retroWindow.component";
import type { InterfaceSocialLink } from "../../types/portfolio.type";
import * as S from "./socialSection.styled";

interface InterfaceSocialSectionProps {
  socialLinks: InterfaceSocialLink[];
}

export function SocialSectionComponent({ socialLinks }: InterfaceSocialSectionProps) {
  return (
    <RetroWindowComponent id="redes" title="[02] REDES_SOCIAIS.NET" rightLabel={`${socialLinks.length} CANAIS`}>
      <S.SectionIntro>
        Canais oficiais para acompanhar meu trabalho, explorar códigos e entrar em contato.
      </S.SectionIntro>

      <S.SocialGrid>
        {socialLinks.map((socialLink) => {
          const isExternalUrl = socialLink.URL.startsWith("http");

          return (
            <S.SocialCardLink
              key={socialLink.ID}
              href={socialLink.URL}
              target={isExternalUrl ? "_blank" : undefined}
              rel={isExternalUrl ? "noopener noreferrer" : undefined}
            >
              <S.SocialCardTop>
                <S.PlatformBadge>
                  <S.GlyphBox>{socialLink.GLYPH}</S.GlyphBox>
                  <span>{socialLink.PLATFORM}</span>
                </S.PlatformBadge>
                <S.ExternalIndicator>ACESSAR ↗</S.ExternalIndicator>
              </S.SocialCardTop>

              <S.HandleText>{socialLink.HANDLE}</S.HandleText>
              <S.DescriptionText>{socialLink.DESCRIPTION}</S.DescriptionText>
            </S.SocialCardLink>
          );
        })}
      </S.SocialGrid>
    </RetroWindowComponent>
  );
}
