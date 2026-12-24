import { BrowserRouter } from 'react-router';
import { tempAdmin } from '../lib/tempAdmin';
import { AppRoutes } from './routes';

/**
 * Application router using React Router's declarative <BrowserRouter>.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes role={tempAdmin.role} />
    </BrowserRouter>
  );
}
