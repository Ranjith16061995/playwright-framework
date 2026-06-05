const{expect,test} = require('@playwright/test')

test("login page", async({browser})=>{


const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
console.log(await page.title());


const [page2] = await Promise.all([

    context.waitForEvent("page"),
    page.locator('//a[text()="OrangeHRM, Inc"]').click()])

    console.log(await page2.title());

})