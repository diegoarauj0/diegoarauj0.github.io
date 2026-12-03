import { RetroWindowComponent } from "../retroWindow/retroWindow.component";
import type { InterfaceProfileInfo } from "../../types/portfolio.type";
import * as S from "./heroSection.styled";

interface InterfaceHeroSectionProps {
  profile: InterfaceProfileInfo;
}

export function HeroSectionComponent({ profile }: InterfaceHeroSectionProps) {
  return (
    <RetroWindowComponent id="topo" title="[00] IDENTIDADE.TXT" rightLabel={profile.STATUS_LABEL}>
      <S.HeroGrid>
        <div>
          <S.PromptLine>{`> cat ${profile.HANDLE}.txt`}</S.PromptLine>
          <S.Profile>
            <S.Avatar src="/perfil.png" alt="Perfil" />
            <S.DisplayName>{profile.DISPLAY_NAME}</S.DisplayName>
            <S.DisplayNickname>{profile.DISPLAY_NICKNAME}</S.DisplayNickname>
          </S.Profile>
          <S.BioText>{profile.BIO}</S.BioText>

          <S.ActionGroup>
            <S.HeroActionLink href="#projetos" $variant="primary">
              VER PROJETOS ↓
            </S.HeroActionLink>
            <S.HeroActionLink href="#redes" $variant="secondary">
              REDES SOCIAIS →
            </S.HeroActionLink>
          </S.ActionGroup>
        </div>

        <S.SpecPanel aria-label="Resumo do perfil">
          <S.SpecRow>
            <S.SpecKey>Usuário</S.SpecKey>
            <S.SpecValue>@{profile.HANDLE}</S.SpecValue>
          </S.SpecRow>
          <S.SpecRow>
            <S.SpecKey>Local</S.SpecKey>
            <S.SpecValue>{profile.LOCATION}</S.SpecValue>
          </S.SpecRow>
        </S.SpecPanel>
      </S.HeroGrid>
    </RetroWindowComponent>
  );
}
