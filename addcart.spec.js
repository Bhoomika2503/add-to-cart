import { test, expect } from '@playwright/test';
import {loginPage} from "../pages/loginpage.po"

import logindata from "../testData/logindata.json"

import {inventoryPage} from "../pages/inventorypage.po"


import {CartPage } from "../pages/cartpage.po"

test('Add product to cart and verify', async ({ page }) => {

   const login = new loginPage(page)
   const inventory = new inventoryPage(page)
   const cart = new CartPage(page)

   await login.launchURL()
   await login.login(logindata.username, logindata.password)

   await login.loginSuccess()
   // await inventory.addProductstoCart()
   // await inventory.navigatetoCart()
   //await cart.verifyProdyctsInCart()

   const prices = await page.$$('//div[@data-test="inventory-item-price"]').allTextContents()

   console.log(prices)



})