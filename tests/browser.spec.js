const {test, expect} = require ('@playwright/test');




test ("open browser",async({browser})=>
{
      const context = await browser.newContext();
      const page =  await context.newPage();
       await page.goto("https://www.demoblaze.com/");;
       console.log(await page.title())
       await expect(page).toHaveTitle("STORE")
});

test("open chorme",async ({browser}) =>{
       

    const context = await  browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.demoblaze.com/");
    console.log(await page.title("STORE"))



}
    
)








test("open page", async({page}) =>{

    await page.goto("https://www.demoblaze.com/")


});