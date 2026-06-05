const { test,expect } = require("@playwright/test")

test("datepicker", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log(await page.title());

    const year = "2026";
    const month = "May";
    const date = "30";
    await page.locator('//input[@id="datepicker"]').click();
    
    while(true)
        
        {
            const currentyear = await page.locator('//span[@class="ui-datepicker-year"]').textContent();
            const currentmonth = await page.locator('//span[@class="ui-datepicker-month"]').textContent();  
            
            if(currentyear === year && currentmonth === month)
            {
                break;
            }

            await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-e']").click();
        }


    const dates = await page.$$("//a[@class='ui-state-default']");
    
    for (const dt of dates) {
        if (await dt.textContent() === date) {
            await dt.click();
        }
    }
    
    await page.waitForTimeout(3000);})


    