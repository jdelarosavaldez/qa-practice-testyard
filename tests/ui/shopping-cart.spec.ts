import { expect, test } from '@playwright/test';
import { ShopPage } from '../pages/shop.page.js';

test('TC-UI-001 | Add an in-stock product to an empty cart and apply free shipping', async ({ page }) => {
  // Preconditions: a fresh browser session with no saved cart.
  await page.addInitScript(() => localStorage.clear());
  const shop = new ShopPage(page);

  await shop.open();
  await shop.addProduct('Mechanical Keyboard');

  await expect(shop.cartLine('Mechanical Keyboard')).toBeVisible();
  await expect(shop.cartLine('Mechanical Keyboard').getByTestId('qty')).toHaveText('1');
  await expect(shop.subtotal).toHaveText('$89.99');
  await expect(shop.shipping).toHaveText('FREE');
});
