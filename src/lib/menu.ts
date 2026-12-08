import type { Category, CategoryGroup, MenuSnapshot, Product } from '../domain/types';

export interface CategorySection {
  category: Category;
  products: Product[];
}

export interface GroupView {
  group: CategoryGroup;
  sections: CategorySection[];
  productCount: number;
}

/** Builds the ordered group → category → product tree. Empty categories are dropped. */
export function buildGroupViews(menu: MenuSnapshot): GroupView[] {
  const byCategory = new Map<string, Product[]>();
  for (const p of menu.products) {
    const list = byCategory.get(p.categoryId) ?? [];
    list.push(p);
    byCategory.set(p.categoryId, list);
  }
  return [...menu.groups]
    .sort((a, b) => a.order - b.order)
    .map((group) => {
      const sections = menu.categories
        .filter((c) => c.groupId === group.id)
        .sort((a, b) => a.order - b.order)
        .map((category) => ({ category, products: byCategory.get(category.id) ?? [] }))
        .filter((s) => s.products.length > 0);
      return {
        group,
        sections,
        productCount: sections.reduce((n, s) => n + s.products.length, 0),
      };
    })
    .filter((g) => g.productCount > 0);
}

export function findProduct(menu: MenuSnapshot, id: string): Product | undefined {
  return menu.products.find((p) => p.id === id);
}

export function findCategory(menu: MenuSnapshot, id: string): Category | undefined {
  return menu.categories.find((c) => c.id === id);
}

export function findGroup(menu: MenuSnapshot, id: string): CategoryGroup | undefined {
  return menu.groups.find((g) => g.id === id);
}
