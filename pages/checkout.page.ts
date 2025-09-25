import { Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly addToCartBtn = 'button[data-test="add-to-cart"]';
  readonly cartLink = 'a[href="/cart"]';
  readonly checkoutBtn = 'button[data-test="checkout"]';

  constructor(page: Page) {
    this.page = page;
  }

  async gotoProduct(productId: string) {
    await this.page.goto(`https://example.com/product/${productId}`);
  }

  async addToCart() {
    await this.page.click(this.addToCartBtn);
  }

  async openCart() {
    await this.page.click(this.cartLink);
  }

  async checkout() {
    await this.page.click(this.checkoutBtn);
  }
}