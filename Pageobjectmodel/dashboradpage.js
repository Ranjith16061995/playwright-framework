class DashboradPage{

constructor(page){

    this.page = page;
    this.options = page.locator('//h5');
    this.cartbutton = page.locator("//button[@routerlink='/dashboard/cart']")
    this.addtocartbutton = page.locator("//h5/b[text()='ZARA COAT 3']/following::button[2]/i[@class='fa fa-shopping-cart']")


}

async optionslist(){
   await this.options.first().waitFor();
   return await this.options.allTextContents()
}

async cartbuttonclick(){
    await this.cartbutton.click();

}

async selectproduct(productname){

    for (let value of await this.optionslist())
    {
        if(value.includes(productname))

            {
                await this.addtocartbutton.click();
                break;
            }


    }

}
}

module.exports = {DashboradPage};