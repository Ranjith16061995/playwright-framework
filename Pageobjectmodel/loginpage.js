class LoginPage{

    constructor(page){

        this.page = page;
        this.username = page.locator('//input[@id="userEmail"]')
        this.password = page.locator('//input[@id="userPassword"]')
        this.loginButton = page.locator('//input[@class="btn btn-block login-btn"]')

    }

    async Goto(){

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async login(username,password){

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');


}}

module.exports = {LoginPage};