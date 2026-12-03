import styled from 'styled-components';

export const PageShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 640px) {
    padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.md}`};
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;
