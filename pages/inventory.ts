import {Page,Locator} from "@playwright/test";
 
export class Add_to_cart{
    constructor(private readonly page:Page){}

    readonly item:Locator = this.page.locator('#add-to-cart-sauce-labs-backpack');
    readonly clickbtn:Locator = this.page.locator('.shopping_cart_link');
    readonly checkbtn:Locator = this.page.locator('#checkout');
    // readonly item:Locator = this.page.locator('#add-to-cart-sauce-labs-bike-light');
    // readonly item:Locator = this.page.locator('#add-to-cart-sauce-labs-bolt-t-shirt');

    async AddCart(){
        await this.item.click();
        await this.clickbtn.click();
        await this.checkbtn.click();
    }
} 