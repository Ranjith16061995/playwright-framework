const { test,expect } = require("@playwright/test")

test("dropdown", async({page}) =>{

    const document = page.locator("//a[contains(text(),'Free Access')]");

    const username = page.locator('//input[@id="username"]')
    const password = page.locator("[id='password']")
    const signbutton = page.locator('//input[@id="signInBtn"]')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2")
   
   
    // const dropdow = await page.locator('//select[@class="form-control"]/option');
    // await expect(dropdow).toHaveCount(3);

    // const dropdown = await page.$$('//select[@class="form-control"]/option')
    // console.log(dropdown);
    // console.log("num of option", dropdown.length)


    // const options  = await page.locator('//select[@class="form-control"]').textContent();
    // console.log(options);
    // await expect(options.includes("Teacher")).toBeTruthy();


    // const option = await page.$$('//select[@class="form-control"]/option');
    // let status = false;

    // for(let value of option)
    // {
    //     let options = await value.textContent();
    //     if (options.includes('Teacher'))
    //     {
    //         status = true;
    //         break;
    //     }
        

    // }

    // expect(status).toBeTruthy();

    // await page.locator('//select[@class="form-control"]').selectOption('consult');
    // await page.locator('(//input[@id="usertype"])[2]').click();
    await page.locator('//input[@id="terms"]').click();
    await expect(page.locator('//input[@id="terms"]')).toBeChecked();
    await page.locator('//input[@id="terms"]').uncheck();
    expect(await page.locator('//input[@id="terms"]').isChecked()).toBeFalsy();
    await expect(document).toHaveAttribute("class","blinkingText");

    

})