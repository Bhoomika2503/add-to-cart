import { test, expect } from '@playwright/test';


test ("Varify login with valid credentials", async ({page})=>
{
await page.goto(" ")
await page.locator("input[name='Username'").fill("Admin")
await page.loactor("input['name='password'").fill("admin123")
await page.locator("button['type='submit'").click()
})