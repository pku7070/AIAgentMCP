// @ts-check
const { test, expect } = require('@playwright/test');

test('Login, Add iPhone X to Cart, and Verify Checkout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Verify page title
  await expect(page).toHaveTitle(/LoginPage Practise/);

  // Fill in login credentials
  // Username field
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');

  // Password field
  await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');

  // Select "Admin" radio button
  await page.getByRole('radio', { name: 'Admin' }).check();

  // Select "Student" from dropdown
  await page.locator('select').selectOption('Student');

  // Check the terms and conditions checkbox
  await page.getByRole('checkbox', { name: 'I Agree to the terms and' }).check();

  // Click Sign In button
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Wait for shop page to load
  await page.waitForURL('**/angularpractice/shop');
  await expect(page).toHaveTitle('ProtoCommerce');

  // Add iPhone X to cart
  // Using the app-card filter to find the iPhone X card and click Add button
  await page.locator('app-card').filter({ hasText: 'iphone X' }).getByRole('button', { name: 'Add' }).click();

  // Verify item is added to cart by checking checkout count
  await expect(page.getByText('Checkout ( 1 )')).toBeVisible();

  // Click on Checkout to view cart
  await page.getByText('Checkout ( 1 )').click();

  // Verify the cart page is displayed with the product
  const cartTable = page.locator('table');
  await expect(cartTable).toBeVisible();

  // Verify iPhone X product is in the cart
  const iphoneXRow = page.locator('app-card').filter({ hasText: 'iphone X' });
  await expect(iphoneXRow).toBeVisible();

  // Verify product details in cart
  const productName = page.getByRole('heading', { name: 'iphone X' });
  await expect(productName).toBeVisible();

  // Verify price is displayed (₹. 100000)
  const priceCell = page.locator('cell').filter({ hasText: '100000' });
  await expect(priceCell.first()).toBeVisible();

  // Verify "In Stock" status
  const stockStatus = page.locator('strong').filter({ hasText: 'In Stock' });
  await expect(stockStatus).toBeVisible();

  // Verify Checkout button is present and clickable
  const checkoutButton = page.getByRole('button', { name: 'Checkout' }).nth(1);
  await expect(checkoutButton).toBeVisible();

  console.log('✓ Successfully logged in');
  console.log('✓ Successfully added iPhone X to cart');
  console.log('✓ Successfully navigated to checkout');
  console.log('✓ Successfully verified product in cart');
});
