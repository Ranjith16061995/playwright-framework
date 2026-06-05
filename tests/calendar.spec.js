const {test,expect} = require("@playwright/test")

test("date picker", async({page}) =>{

    const year = "2027"
    const month = "March"
    const date = "20";
     
    ////div[@class="react-calendar__decade-view__years"]

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    console.log(await page.title());
    await page.locator('//button[@class="react-date-picker__calendar-button react-date-picker__button"]').click();
    await page.locator('//button[@class="react-calendar__navigation__label"]').click();
    await page.locator('//button[@class="react-calendar__navigation__label"]').click();
    const yearText = await page.locator('//div[@class="react-calendar__decade-view__years"]').allTextContents();
    console.log(yearText);

    
    const result = yearText[0].match(/.{1,4}/g);

    console.log(result);
    

    for(let YT of result)
    {
      console.log(YT);
    if ( YT === year)

        {
            await page.locator(`//button[text()='${year}']`).click();
        }

    } 

    const monthText = await page.locator('//div[@class="react-calendar__year-view__months"]').textContent();    
    console.log(monthText);

    const months = monthText.match(/[A-Z][a-z]+/g);

    console.log(months);
    for (let value of months)
    {
        if (value === month)

            {
                await page.locator(`//abbr[text()='${month}']`).click();
                break;
            }
    } 
    
    

    const dateText = await page.locator('//div[@class="react-calendar__month-view__days"]').textContent();
    console.log(dateText);
      

    await page.waitForTimeout(5000);    

})