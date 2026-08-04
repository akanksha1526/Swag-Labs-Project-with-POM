import { Add_to_cart } from "../pages/inventory";

import { CheckOut } from "../pages/checkout";
import { Loginpage } from "../pages/swag_labs_login";

import {test as base,expect} from "@playwright/test";

type MyFixture = {
    loginpage:Loginpage;
    checkout:CheckOut;
    cart:Add_to_cart;

};
export const test = base.extend<MyFixture>({
    loginpage: async({page},use)=>{
        await use(new Loginpage(page));
    },
    checkout: async({page},use)=>{
        await use(new CheckOut(page));
    },
    cart: async({page},use)=>{
        await use(new Add_to_cart(page));
    }

})
export {expect};