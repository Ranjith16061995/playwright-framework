const { test, expect } = require( '@playwright/test');

test('login page', async ({ page }) => {
    const username = page.locator('//input[@id="username"]')
    const password = page.locator("[id='password']")
    const signbutton = page.locator('//input[@id="signInBtn"]')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    console.log(await page.title());
    await username.fill("rahulshettyacademy");
    await password.fill("leisif")
    await signbutton.click()
    console.log(await page.locator('[style*="none"]').textContent());
    await expect(page.locator('[style*="none"]')).toContainText("Incorrect")
    await username.fill("");
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await signbutton.click();
    console.log(await page.locator('//a[text()="iphone X"]').textContent());
    console.log(await page.locator('//a[text()="Samsung Note 8"]').textContent());
    console.log(await page.locator("//h4[contains(@class,'card-title')]").allTextContents());






});