import { test, expect } from '@playwright/test';

test('Flujo completo de compra', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // Validar inventario
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();

  // Agregar producto (más seguro)
  const addToCartBtn = page.locator('[data-test^="add-to-cart-"]').first();
  await expect(addToCartBtn).toBeVisible();
  await addToCartBtn.click();

  // Validar carrito (badge)
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Ir al carrito
  await page.click('[data-test="shopping-cart-link"]');

  // Validar que sí hay producto en carrito
  await expect(page.locator('.cart_item')).toBeVisible();

  // Checkout
  await page.click('[data-test="checkout"]');

  // Datos
  await page.fill('[data-test="firstName"]', 'Juan');
  await page.fill('[data-test="lastName"]', 'Perez');
  await page.fill('[data-test="postalCode"]', '64000');

  await page.click('[data-test="continue"]');

  // Confirmación

  // Esperar cambio de página (CLAVE)
  await expect(page).toHaveURL(/checkout-step-two/);

  // Validar resumen
  await expect(page.locator('.summary_info')).toBeVisible();
 
  // Finalizar compra
  await page.click('[data-test="finish"]');
  // Validación final
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});