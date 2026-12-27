import { BrowserRouter } from 'react-router';
import { AppRoutes } from './routes';

/**
 * Application router using React Router's declarative <BrowserRouter>.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
