
const { test, expect } = require('@playwright/test');
const dadosTeste = require('../dados-teste.json');

// TESTE 1: Login com dados válidos
test('Deve realizar login com dados válidos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(dadosTeste.usuario);
  await page.locator('[data-test="password"]').fill(dadosTeste.senha);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// TESTE 2: Login com senha inválida
test('Não deve realizar login com senha inválida', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(dadosTeste.usuario);
  await page.locator('[data-test="password"]').fill('senha_incorreta');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match');
});

// TESTE 3: Adicionar produto ao carrinho
test('Deve adicionar produto ao carrinho', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(dadosTeste.usuario);
  await page.locator('[data-test="password"]').fill(dadosTeste.senha);
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/cart.html/);
  await expect(page.locator('.cart_item .inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');
});

// TESTE 4: Finalizar compra com dados fictícios
test('Deve finalizar compra com dados fictícios', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(dadosTeste.usuario);
  await page.locator('[data-test="password"]').fill(dadosTeste.senha);
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill(dadosTeste.nome);
  await page.locator('[data-test="lastName"]').fill(dadosTeste.sobrenome);
  await page.locator('[data-test="postalCode"]').fill(dadosTeste.cep);

  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/checkout-step-two/);

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
