const {test, expect} = require ('@playwright/test');

test("childwindow",async({browser})=>{



    const context = await browser.newContext();
    const page = await context.newPage();
    const document = page.locator("//a[contains(@href,'documents-request')]")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title());
    
    const [newpage] = await Promise.all([

        context.waitForEvent('page'),
        document.click(),
    ])

   const text = await newpage.locator("//p[@class='im-para red']").textContent();
   const arrytext = text.split("@");
   const domain = arrytext[1].split(" ")[0]
   console.log(domain);

})