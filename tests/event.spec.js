const {test,expect} = require('@playwright/test')

test("Event login",async({page})=>{

    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await expect(page).toHaveTitle("EventHub — Discover & Book Events");
    console.log(await page.title());
    await page.locator('//input[@id="email"]').fill("ranjithkumar@gmail.com");
    await page.locator('//input[@id="password"]').fill("Ranjith@5");
    await page.locator('//button[@id="login-btn"]').click();
    await expect(page.locator('//span[text()="Browse Events →"]')).toBeVisible();

})


test("dialog event", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log(await page.title());

    page.on("dialog", async (dialog)=>{

    expect(dialog.type()).toBe("alert");
    expect(dialog.message()).toBe("I am an alert box!");

    await dialog.accept();
})

await page.locator('//button[@id="alertBtn"]').click();

})


test.only("dialog prompt", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log(await page.title());

    page.on("dialog", async (dialog)=>{

    expect(dialog.type()).toContain("prompt");
    expect(dialog.message()).toContain("Please enter your name:");
    expect(dialog.defaultValue()).toContain("Harry Poter")

    await dialog.accept("Ranjith");
})

await page.locator('//button[@id="promptBtn"]').click();

})