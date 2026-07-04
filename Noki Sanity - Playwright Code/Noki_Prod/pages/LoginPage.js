// pages/LoginPage.js

const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
      this.page = page;
      this.emailInput = page.locator("input[name='email']");
      this.passwordInput = page.locator("input[type='password']");
      this.loginButton = page.locator("//button[text()='Login']");
      this.selectAccount = page.locator("//div[text()='Select Account ID']");
       this.accountId = page.locator("(//div[contains(@id,'listbox')]/div/div)[2]");

    }
  
    async goto(url) {
        await this.page.goto(url);
     
    }
  
    async login(email, password) {

      await this.emailInput.fill(email);
  
      await this.passwordInput.fill(password);
      await this.loginButton.click();
      await this.page.waitForTimeout(6000);

      if(await this.selectAccount.isVisible()){

       await this.selectAccount.click();
       await this.accountId.click();
       await this.loginButton.click();

      }else{
        console.log("Select Account button not visible.");
      }
      

      await expect(this.page).toHaveURL(/dashboard|home/);

      
    }
  }
  
  module.exports = { LoginPage };
  