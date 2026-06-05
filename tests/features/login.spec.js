const {test,expect} = require('@playwright/test')

test("browser login", async({browser})=>{

let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://www.demoblaze.com/");
console.log(await page.title());
await expect(page).toHaveTitle("STORE");
});


test(" login", async({page})=>{
const username = page.locator('//input[@id="username"]');
const password = page.locator('//input[@id="password"]');
const signInBtn = page.locator('//input[@id="signInBtn"]');
const dropdown = page.locator('//select[@class="form-control"]');
const radioBtn = page.locator('//span[@class="radiotextsty"]').last();
const terms = page.locator('//input[@id="terms"]');
const blinkingText = page.locator('(//a[@class="blinkingText"])[1]');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await username.click();
await username.fill("rahulshettyacademy");
await password.click();
await password.fill("learning");
await signInBtn.click();
console.log(await page.locator('[style*="block"]').textContent());
await expect(page.locator('[style*="block"]')).toContainText("Old password");
await username.click();
await username.fill("rahulshettyacademy");
await password.click();
await password.fill("Learning@830$3mK2");
await dropdown.click();
await dropdown.selectOption('consult');
await radioBtn.click();
await page.locator('//button[@id="okayBtn"]').click();
console.log(await radioBtn.isChecked());
await expect(radioBtn).toBeChecked();
await terms.click();
await terms.uncheck();
expect(await terms.isChecked()).toBe(false);
await expect(blinkingText).toHaveAttribute("class", "blinkingText");
await signInBtn.click();
await page.locator('//h4[@class="card-title"]').first().waitFor();
const cardTitles = await page.locator('//h4[@class="card-title"]').allTextContents();
console.log(cardTitles);
await page.waitForTimeout(5000);
})

test("child window handling", async({browser})=>{

    const context= await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('//input[@id="username"]');

    const blinkingText = page.locator('(//a[@class="blinkingText"])[1]');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    const  [newpage] = await Promise.all([
        context.waitForEvent('page'),
        blinkingText.click()
    ])

    console.log(await newpage.title());
    const text = await newpage.locator('//p[contains(text(),"Please email us at ")]').textContent();

    console.log(text);

    const domain = text.split("@");
    const email= domain[1].split(" ")[0];
    console.log(email);

    await username.fill('email');

    console.log(await username.inputValue());
})