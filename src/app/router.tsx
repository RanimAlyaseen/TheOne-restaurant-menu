import { createBrowserRouter, type RouteObject } from 'react-router';
import { RootLayout } from './RootLayout';
import { LocaleLayout } from './LocaleLayout';
import { WelcomePage } from '../features/welcome/WelcomePage';
import { HomePage } from '../features/menu/HomePage';
import { GroupRedirect, MenuPage } from '../features/menu/MenuPage';
import { ProductPage } from '../features/product/ProductPage';
import { InfoPage } from '../features/info/InfoPage';
import { AdminPage } from '../features/admin/AdminPage';
import { NotFoundPage } from '../features/menu/NotFoundPage';

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <WelcomePage /> },
      {
        path: '/:lang',
        element: <LocaleLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'menu', element: <MenuPage /> },
          { path: 'menu/:groupId', element: <GroupRedirect /> },
          { path: 'item/:productId', element: <ProductPage /> },
          { path: 'info', element: <InfoPage /> },
          { path: 'admin', element: <AdminPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const createAppRouter = () => createBrowserRouter(routes);
