import styled from 'styled-components';

export const TopToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const SectionIntro = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 58ch;
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

interface InterfaceFilterButtonStyleProps {
  $isActive: boolean;
}

export const FilterButton = styled.button<InterfaceFilterButtonStyleProps>`
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border: 1px solid
    ${({ theme, $isActive }) =>
      $isActive ? theme.colors.accentSecondary : theme.colors.border};
  background-color: ${({ theme, $isActive }) =>
    $isActive
      ? theme.colors.accentSecondaryDark
      : theme.colors.backgroundSurface};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.accentSecondary : theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  text-transform: uppercase;
  letter-spacing: 0.06em;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentSecondary};
    color: ${({ theme }) => theme.colors.accentSecondary};
  }
`;

export const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProjectCard = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.colors.shadow};
`;

export const CardTopMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  border-bottom: 1px dashed ${({ theme }) => theme.colors.border};
  padding-bottom: ${({ theme }) => theme.spacing.xs};
`;

export const ProjectCode = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.accentPrimary};
`;

export const MetaRight = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const PlaceholderBadge = styled.span`
  padding: 2px 6px;
  border: 1px solid ${({ theme }) => theme.colors.accentSecondary};
  background-color: ${({ theme }) => theme.colors.accentSecondaryDark};
  color: ${({ theme }) => theme.colors.accentSecondary};
  font-size: 0.6875rem;
  letter-spacing: 0.05em;
`;

export const YearLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ProjectTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: 400;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-top: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

export const ProjectDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const TechBadge = styled.li`
  padding: 2px 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.backgroundSurface};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.6875rem;
`;

interface InterfaceActionFooterStyleProps {
  $hasLiveLink: boolean;
}

export const ActionFooter = styled.div<InterfaceActionFooterStyleProps>`
  display: grid;
  grid-template-columns: ${({ $hasLiveLink }) =>
    $hasLiveLink ? 'repeat(2, minmax(0, 1fr))' : '1fr'};
  gap: ${({ theme }) => theme.spacing.sm};
  padding-top: ${({ theme }) => theme.spacing.sm};
  border-top: 1px dashed ${({ theme }) => theme.colors.border};

  @media (max-width: 440px) {
    grid-template-columns: 1fr;
  }
`;

interface InterfaceProjectLinkStyleProps {
  $variant: 'live' | 'repository';
}

export const ProjectActionLink = styled.a<InterfaceProjectLinkStyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border: 2px solid
    ${({ theme, $variant }) =>
      $variant === 'live'
        ? theme.colors.accentPrimary
        : theme.colors.border};
  background-color: ${({ theme, $variant }) =>
    $variant === 'live'
      ? theme.colors.accentPrimaryDark
      : theme.colors.backgroundSurface};
  color: ${({ theme, $variant }) =>
    $variant === 'live'
      ? theme.colors.accentPrimary
      : theme.colors.textPrimary};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.05em;
  text-transform: uppercase;
  transition:
    border-color 120ms ease,
    color 120ms ease,
    background-color 120ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentSecondary};
    background-color: ${({ theme }) => theme.colors.accentSecondaryDark};
    color: ${({ theme }) => theme.colors.accentSecondary};
  }
`;
