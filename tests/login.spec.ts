import {test} from "../Fixtures/fixtures.ts";
import { login_details,userdetails} from "../testdata/datadriven";


test('Swag Labs Application',async({page,loginpage,checkout,cart})=>{

    //url
    await page.goto('/');


    //calling function
    await loginpage.Login(login_details.user,login_details.pass);
    await cart.AddCart();
    await checkout.details(userdetails.f_name,userdetails.l_name,userdetails.code);
    await checkout.continuebuttonclick();

    //calling expectation url function
    await loginpage.expectation();
    
})






