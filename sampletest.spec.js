import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');

  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
   const prices = await page.locator('//div[@data-test="inventory-item-price"]').allTextContents()

   console.log(prices)

   const numericprices = prices.map( price => parseFloat(price.replace("$" , "")))

   console.log(numericprices)

   const sortedprices = numericprices.sort((a,b) => a-b)

   console.log(sortedprices)

   console.log(sortedprices[sortedprices.length-3])
    console.log(sortedprices[sortedprices.length-2])

   await page.locator(`//button[text()='Add to cart']/../div[1][contains(., ${sortedprices[sortedprices.length-3]})]/../button`).nth(0).click()
   await page.locator(`//button[text()='Add to cart']/../div[1][contains(., ${sortedprices[sortedprices.length-2]})]/../button`).nth(0).click()







});