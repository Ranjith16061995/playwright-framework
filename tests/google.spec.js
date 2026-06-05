const {test,expect} = require('@playwright/test')

test('google form', async({page}) => {

    await page.goto("https://www.google.com/")
    await
    await page.waitForTimeout(5000);

})