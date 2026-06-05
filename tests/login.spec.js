const { test,expect } = require("@playwright/test")
const{LoginPage}=require('../Pageobjectmodel/loginpage');
const { DashboradPage } = require("../Pageobjectmodel/dashboradpage");
const{cartPage}=require('../Pageobjectmodel/cartpage');
const DataSet = JSON.parse(JSON.stringify(require('../testdata/testdatacart.json')));

test("login page", async({page})=>{

    
    

    const loginPage = new LoginPage(page);
    
    await loginPage.Goto();
    console.log(await page.title());
    await loginPage.login(DataSet.username, DataSet.password);


    const dashboardPage = new DashboradPage(page);

    console.log(await dashboardPage.optionslist());

    
    const options = await dashboardPage.optionslist();
    await dashboardPage.selectproduct(DataSet.productname);
    await dashboardPage.cartbuttonclick();

    // await page.waitForTimeout(5000);

    const kartPage = new cartPage(page);
    await kartPage.cartpage();


   
   
   
    

   
    await page.locator('//input[@placeholder="Select Country"]').click();
    await page.locator('//input[@placeholder="Select Country"]').pressSequentially("ind",{delay:150});
    await page.locator('//button[contains(@class,"ta-item")]/span[text()=" India"]').click();
    const userEmailInput = page.locator('//div[contains(@class,"user__name")]/input[@type="text" or @type="email"]');
    if (await userEmailInput.count() > 0) {
        await expect(userEmailInput).toHaveValue(DataSet.username);
    } else {
        await expect(page.locator(`//input[@value="${DataSet.username}"]`)).toBeVisible();
    }
    await page.locator('//a[contains(text(),"Place Order ")]').click();
    const orderConfirmation = page.getByText(/thankyou for the order/i);
    await expect(orderConfirmation).toBeVisible();
    const orderNumber = await page.locator('//td[@class="em-spacer-1"]/label[@class="ng-star-inserted"]').textContent();
    console.log(orderNumber);
    await page.locator('//label[@routerlink="/dashboard/myorders"]').click();
    await page.locator('//tbody/tr/td').first().waitFor();
    const orderDetails = await page.locator('//tbody/tr/th').allTextContents();
    console.log(orderDetails);
    if (orderDetails.includes(orderNumber))
    {
        console.log("order number is present in the order details");
    }


    
    // await page.locator("//button[text()='Checkout']").click();
    // await page.locator("//input[@placeholder='Select Country']").fill("ind");
    // await page.locator("//button[contains(@class,'ta-item')]/span[text()=' India']").click();
    // await page.locator("//a[text()='Place Order']").click();
    // await expect(page.locator("//h1")).toHaveText(" Thankyou for the order. ");
    
    
    
    

    
    

})


