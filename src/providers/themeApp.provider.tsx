import { GlobalStyle } from '../styles/global.styled';
import { ThemeProvider } from 'styled-components';
import { theme } from '../styles/theme';
import type { ReactNode } from 'react';

interface InterfaceThemeAppProviderProps {
  children: ReactNode;
}

export function ThemeAppProvider({ children }: InterfaceThemeAppProviderProps) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      {children}
    </ThemeProvider>
  );
}
