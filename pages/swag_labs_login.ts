//import page and locator
import {Page,Locator,expect} from "@playwright/test";

//creating class
export class Loginpage{
    //constructor
    constructor(private readonly page:Page){}
    
    //locators
    readonly username:Locator = this.page.locator('#user-name');
    readonly password:Locator = this.page.locator('#password');
    readonly loginbtn:Locator = this.page.locator('#login-button');

    //function to fill details and to click login button
    async Login(user:string,pass:string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginbtn.click();
    }
    async expectation(){
        await expect(this.page).toHaveURL('/inventory.html');
}
}