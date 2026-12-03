import styled from "styled-components";

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: ${({ theme }) => theme.spacing.lg};
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const PromptLine = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.accentPrimary};
  letter-spacing: 0.08em;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

export const Avatar = styled.img`
  border: 5px solid ${({ theme }) => theme.colors.border};

  width: 100px;
  height: 100px;

  grid-column: 1 / 1;
  grid-row: 1 / 2;
`;

export const Profile = styled.div`
  display: grid;

  grid-template-columns: 100px auto;
  grid-template-rows: 50px 50px;

  gap: 10px;
`;

export const DisplayName = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: 400;
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.textPrimary};

  display: flex;
  align-items: end;

  grid-column: 2 / 3;
  grid-row: 1 / 2;

  @media (max-width: 640px) {
    font-size: ${({ theme }) => theme.fontSizes.xl};
  }
`;

export const DisplayNickname = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.accentSecondary};

  display: flex;


  grid-column: 2 / 3;
  grid-row: 2 / 3;
`;

export const BioText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 64ch;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const ActionGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

interface InterfaceHeroButtonStyleProps {
  $variant: "primary" | "secondary";
}

export const HeroActionLink = styled.a<InterfaceHeroButtonStyleProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border: 2px solid
    ${({ theme, $variant }) => ($variant === "primary" ? theme.colors.accentPrimary : theme.colors.border)};
  background-color: ${({ theme, $variant }) =>
    $variant === "primary" ? theme.colors.accentPrimaryDark : theme.colors.backgroundSurface};
  color: ${({ theme, $variant }) => ($variant === "primary" ? theme.colors.accentPrimary : theme.colors.textPrimary)};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: 3px 3px 0 ${({ theme }) => theme.colors.shadow};
  transition:
    transform 100ms ease,
    border-color 120ms ease,
    color 120ms ease;

  &:hover {
    transform: translate(-1px, -1px);
    border-color: ${({ theme }) => theme.colors.accentSecondary};
    color: ${({ theme }) => theme.colors.accentSecondary};
  }
`;

export const SpecPanel = styled.aside`
  min-width: 240px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const SpecRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  border-bottom: 1px dashed ${({ theme }) => theme.colors.border};
  padding-bottom: ${({ theme }) => theme.spacing.xs};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const SpecKey = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
`;

export const SpecValue = styled.span`
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: right;
`;
