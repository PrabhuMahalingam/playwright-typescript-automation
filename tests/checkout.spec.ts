import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/checkout.page';

test('Add product to cart and checkout', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.gotoProduct('sample-product');
  await checkout.addToCart();
  await checkout.openCart();
  await checkout.checkout();
  await expect(page).toHaveURL(/order-confirmation/);
});