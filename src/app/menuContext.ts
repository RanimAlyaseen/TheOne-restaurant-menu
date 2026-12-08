import { createContext, useContext } from 'react';
import type { MenuSnapshot } from '../domain/types';
import type { GroupView } from '../lib/menu';

export type MenuState =
  | { status: 'loading' }
  | { status: 'error'; error: unknown }
  | { status: 'ready'; menu: MenuSnapshot; groups: GroupView[] };

export const MenuContext = createContext<{ state: MenuState; retry: () => void } | null>(null);

export function useMenuState() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenuState must be used inside <MenuProvider>');
  return ctx;
}
