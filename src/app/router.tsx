import { createBrowserRouter, type RouteObject } from 'react-router';
import { RootLayout } from './RootLayout';
import { LocaleLayout } from './LocaleLayout';
import { WelcomePage } from '../features/welcome/WelcomePage';
import { HomePage } from '../features/menu/HomePage';
import { GroupPage } from '../features/menu/GroupPage';
import { ProductPage } from '../features/product/ProductPage';
import { InfoPage } from '../features/info/InfoPage';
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
          { path: 'menu/:groupId', element: <GroupPage /> },
          { path: 'item/:productId', element: <ProductPage /> },
          { path: 'info', element: <InfoPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const createAppRouter = () => createBrowserRouter(routes);
