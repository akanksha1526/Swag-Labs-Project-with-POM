import {Page,Locator} from "@playwright/test";

export class CheckOut{
    constructor(private readonly page:Page){}
    readonly firstname:Locator = this.page.locator('#first-name');
    readonly lastname:Locator = this.page.locator('#last-name');
    readonly postalcode:Locator = this.page.locator('#postal-code');
    readonly continuebtn:Locator = this.page.locator('#continue');
    readonly finishbtn:Locator = this.page.locator('#finish');
    readonly homebtn:Locator = this.page.locator('#back-to-products')

    async details(f_name:string,l_name:string,code:string){
        await this.firstname.fill(f_name);
        await this.lastname.fill(l_name);
        await this.postalcode.fill(code);
    }
        
    async continuebuttonclick(){
        await this.continuebtn.click();
        await this.finishbtn.click();
        await this.homebtn.click();
        
    }    }
