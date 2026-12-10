import type { MenuSnapshot } from '../domain/types';
import { menuSnapshot } from './menu';

/**
 * Data-access boundary. The UI only knows this interface. In production an
 * `ApiMenuRepository` (Cloudflare Worker + D1) can replace the static one
 * without touching components.
 */
export interface MenuRepository {
  getMenu(branchId: string): Promise<MenuSnapshot>;
  /**
   * Optional synchronous access for data already in the bundle. Used so the
   * prerendered HTML and the first client render are identical (no loading
   * flash, clean hydration). An API-backed repository simply omits it.
   */
  getMenuSync?(branchId: string): MenuSnapshot | undefined;
}

export class StaticMenuRepository implements MenuRepository {
  constructor(private readonly snapshot: MenuSnapshot = menuSnapshot) {}

  getMenu(branchId: string): Promise<MenuSnapshot> {
    if (branchId !== this.snapshot.branch.id) {
      return Promise.reject(new Error(`Unknown branch: ${branchId}`));
    }
    return Promise.resolve(this.snapshot);
  }

  getMenuSync(branchId: string): MenuSnapshot | undefined {
    return branchId === this.snapshot.branch.id ? this.snapshot : undefined;
  }
}
