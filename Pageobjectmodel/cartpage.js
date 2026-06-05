class cartPage{

    constructor(page){

        this.page = page;
        this.cartPagetext = page.locator('//h3[contains(text(),"ZARA COAT 3")]');
        this.checkoutbutton = page.locator('//button[contains(text(),"Checkout")]');

}

async cartpage(){
    await this.cartPagetext.click();
    await this.checkoutbutton.click();

}

}

module.exports = {cartPage};
