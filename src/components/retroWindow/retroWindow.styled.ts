import styled from 'styled-components';

interface InterfaceWindowWrapperStyleProps {
  $accent?: 'primary' | 'secondary';
}

export const WindowSection = styled.section<InterfaceWindowWrapperStyleProps>`
  background-color: ${({ theme }) => theme.colors.backgroundElevated};
  border: 2px solid
    ${({ theme, $accent }) =>
      $accent === 'secondary'
        ? theme.colors.accentSecondary
        : theme.colors.border};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.colors.shadow};
`;

export const TitleBar = styled.div<InterfaceWindowWrapperStyleProps>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  background-color: ${({ theme, $accent }) =>
    $accent === 'secondary'
      ? theme.colors.accentSecondaryDark
      : theme.colors.backgroundSurface};
  border-bottom: 2px solid
    ${({ theme, $accent }) =>
      $accent === 'secondary'
        ? theme.colors.accentSecondary
        : theme.colors.border};
`;

export const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
`;

export const PixelGlyphs = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  span {
    display: inline-block;
    width: 8px;
    height: 8px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background-color: ${({ theme }) => theme.colors.accentPrimary};
  }

  span:nth-child(2) {
    background-color: ${({ theme }) => theme.colors.accentSecondary};
  }

  span:nth-child(3) {
    background-color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const TitleHeading = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RightLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.accentPrimary};
  letter-spacing: 0.06em;
  flex-shrink: 0;
`;

export const WindowBody = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;
