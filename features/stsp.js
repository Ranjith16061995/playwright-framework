const { given, when, then } = require('@cucumber/cucumber');
const{LoginPage}=require('../Pageobjectmodel/loginpage');
const{test,expect,playwright}=require('@playwright/test');





Given('a login to Ecommerce application with {username} and {password}', async function (username, password) {
          
          const browser = await playwright.chromium.launch({ headless: false });
          const context = await browser.newContext();
          const page =  await context.newPage();
          const loginPage = new LoginPage(page);
          await loginPage.Goto();
          console.log(await page.title());
          await loginPage.login(DataSet.username, DataSet.password);
         });
       
   
       
         When('Add {zara coat 3} to Cart', async function (zara coat 3) {
           const dashboardPage = new DashboradPage(page);

    console.log(await dashboardPage.optionslist());

    
    const options = await dashboardPage.optionslist();
    await dashboardPage.selectproduct(DataSet.productname);
    await dashboardPage.cartbuttonclick();
         });
       
   ? Then Verify "zara coat 3" is displayed in the Cart
       Undefined. Implement with the following snippet:
       
         Then('Verify {string} is displayed in the Cart', function (string) {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });
       
   ? When Enter valid details and Place the Order
       Undefined. Implement with the following snippet:
       
         When('Enter valid details and Place the Order', function () {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });
       
   ? Then Verify order is present in the OrderHistory
       Undefined. Implement with the following snippet:
       
         Then('Verify order is present in the OrderHistory', function () {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });