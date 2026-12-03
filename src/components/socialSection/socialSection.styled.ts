import styled from 'styled-components';

export const SectionIntro = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const SocialCardLink = styled.a`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.colors.shadow};
  transition:
    transform 100ms ease,
    border-color 120ms ease,
    background-color 120ms ease;

  &:hover {
    transform: translate(-2px, -2px);
    border-color: ${({ theme }) => theme.colors.accentPrimary};
    background-color: ${({ theme }) => theme.colors.backgroundSurface};
  }
`;

export const SocialCardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const PlatformBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const GlyphBox = styled.span`
  padding: ${({ theme }) => `2px ${theme.spacing.xs}`};
  border: 1px solid ${({ theme }) => theme.colors.accentPrimary};
  background-color: ${({ theme }) => theme.colors.accentPrimaryDark};
  color: ${({ theme }) => theme.colors.accentPrimary};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;

export const ExternalIndicator = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.accentSecondary};
`;

export const HandleText = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.accentPrimary};
`;

export const DescriptionText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
`;
