import { Outlet, ScrollRestoration } from 'react-router';
import { MenuProvider } from './MenuProvider';

export function RootLayout() {
  return (
    <MenuProvider>
      <Outlet />
      <ScrollRestoration />
    </MenuProvider>
  );
}
