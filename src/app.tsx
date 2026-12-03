import { ThemeAppProvider } from './providers/themeApp.provider';
import { HomePage } from './pages/home.page';

export function App() {
  return (
    <ThemeAppProvider>
      <HomePage />
    </ThemeAppProvider>
  );
}
