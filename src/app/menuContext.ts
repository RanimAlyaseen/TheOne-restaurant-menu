import { createContext, useContext } from 'react';
import type { MenuEdits } from '../domain/edits';
import type { MenuSnapshot } from '../domain/types';
import type { EditsStore } from '../data/editsStore';
import type { GroupView } from '../lib/menu';

export type MenuState =
  | { status: 'loading' }
  | { status: 'error'; error: unknown }
  | {
      status: 'ready';
      /** The guest menu, with the admin's changes applied. */
      menu: MenuSnapshot;
      groups: GroupView[];
      /** The menu as transcribed, before admin changes (for the admin panel). */
      base: MenuSnapshot;
    };

export interface MenuContextValue {
  state: MenuState;
  retry: () => void;
  edits: MenuEdits;
  /** False until saved admin changes have been loaded (added items may still appear). */
  editsReady: boolean;
  editsStore: EditsStore;
}

export const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenuState() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenuState must be used inside <MenuProvider>');
  return ctx;
}
