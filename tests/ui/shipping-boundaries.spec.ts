import { expect, test } from '@playwright/test';
import { ShopPage } from '../pages/shop.page.js';

const boundaryCases = [
  {
    id: 'TC-UI-002',
    title: 'Charge shipping below the free-shipping threshold',
    products: ['Testing JavaScript', 'Desk Lamp', 'Indoor Plant'],
    subtotal: '$74.50',
    shipping: '$5.99',
  },
  {
    id: 'TC-UI-003',
    title: 'Apply free shipping at the threshold',
    products: ['Clean Code', 'Wireless Mouse', 'Indoor Plant'],
    subtotal: '$75.00',
    shipping: 'FREE',
  },
  {
    id: 'TC-UI-004',
    title: 'Keep free shipping above the threshold',
    products: ['The Pragmatic Programmer', 'Standing Desk Mat'],
    subtotal: '$75.50',
    shipping: 'FREE',
  },
] as const;

for (const boundaryCase of boundaryCases) {
  test(`${boundaryCase.id} | ${boundaryCase.title}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
    const shop = new ShopPage(page);

    await shop.open();
    await shop.addProducts(boundaryCase.products);

    await expect(shop.subtotal).toHaveText(boundaryCase.subtotal);
    await expect(shop.shipping).toHaveText(boundaryCase.shipping);
  });
}
