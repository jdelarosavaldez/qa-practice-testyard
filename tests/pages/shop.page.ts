import { type Locator, type Page } from '@playwright/test';

export class ShopPage {
  readonly productCards: Locator;
  readonly cartLines: Locator;
  readonly subtotal: Locator;
  readonly shipping: Locator;

  constructor(private readonly page: Page) {
    this.productCards = page.getByTestId('product-card');
    this.cartLines = page.getByTestId('cart-line');
    this.subtotal = page.getByTestId('subtotal');
    this.shipping = page.getByTestId('shipping');
  }

  async open(): Promise<void> {
    await this.page.goto('/practice/shop');
  }

  product(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }

  async addProduct(name: string): Promise<void> {
    await this.product(name).getByTestId('add-to-cart').click();
  }

  cartLine(name: string): Locator {
    return this.cartLines.filter({ hasText: name });
  }
}
