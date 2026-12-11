//End to End Automation like login, check the item is added to cart after selecting from the available list, then do validations and order the item.


const {test,expect}=require('@playwright/test');
const { text } = require('node:stream/consumers');
test('E2EApp Features',async function({browser}){
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://www.rahulshettyacademy.com/client/#/auth/login');
await expect(page.getByRole('heading', { name: 'Practice Website for Rahul' })).toBeVisible();  //page.locator('h1:has-text("Practice Website for")')
await page.locator("//input[@id='userEmail']").fill('shankariprabu111126@gmail.com');
await page.getByPlaceholder('enter your passsword', { exact: true }).fill('I4prabu*123#');
await page.locator('input[name="login"]').click();
await expect(page.locator('#toast-container')).toBeVisible();
await page.locator("//input[@id='userEmail']").fill('rahulshettyacademy');
await page.getByPlaceholder('enter your passsword', { exact: true }).fill('Learning@830$3mK2');
await page.locator('input[name="login"]').click();
//const emailError = page.locator('div').filter({ hasText: '*Enter Valid Email' });
await page.locator('div').filter({ hasText: '*Enter Valid Email' });
await page.locator("//p[@class='login-wrapper-footer-text']").click();
await expect(page.locator("[class='login-title']")).toBeVisible();
await page.locator("[placeholder='First Name']").fill("sivashankari");
await page.locator("[placeholder='Last Name']").fill("prabu");
await page.locator("#userEmail").fill("shankariprabu@gmail.com");
await page.locator("#userMobile").fill("9999900000");
const selectOptionReg = await page.locator(".custom-select");
await selectOptionReg.selectOption("Engineer");
await page.locator("label .mt-3").nth(1).click();
await page.locator("#userPassword").fill("1000000$Shankari");
await page.locator("#confirmPassword").fill("1000000$Shankari");
await page.locator("[type='checkbox']").click();
await page.locator("#login").click();
await page.locator(".text-reset").click();
await expect(page.getByRole('heading', { name: 'Practice Website for Rahul' })).toBeVisible();  //page.locator('h1:has-text("Practice Website for")')
await page.locator("//input[@id='userEmail']").fill('shankariprabu111126@gmail.com');
await page.getByPlaceholder('enter your passsword', { exact: true }).fill('1000000$Shankari');
await page.locator('input[name="login"]').click();
await expect (page.locator(".blinkingText")).toBeVisible();
const productName= 'iphone 13 pro';
const products = await page.locator('.card-body');
const titles = await page.locator('.card-body b').allTextContents
const count=await products.count();
console.log("Count :" + count);
for(let i=0;i<count;i++){
    if(await products.nth(i).locator("b").textContent()==productName){
        await products.nth(i).locator("text= Add To Cart").click();
        break;
    }
}
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").last().waitFor();
const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
await console.log("bool value:" + bool);
await expect(bool).toBeTruthy();
await page.locator("text=Checkout").click();
await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
const dropdown1 = page.locator(".ta-results");
await expect(dropdown1).toBeVisible();
//await page.locator(".radiotextstyle").last().click();
//await page.locator("#okayBtn").click();
//console.log(await page.locator(".radiotextsty").last().isChecked());
//expect(await page.locator(".radiotextstyle").last().isChecked()).toBeTruthy();
//await expect(page.locator(".radiotextstyle").last()).toBeChecked();
const optionCount = await dropdown1.locator("button").count();
//console.log("Dropdown1:" + dropdown1);
//await dropdown1.waitFor();
//optionCount = await dropdown1.locator("button").count();
console.log("Option Count : " + optionCount);
for(let i=0;i<optionCount;++i){

   const text = await dropdown1.locator("button").nth(i).textContent();

    console.log("Option : " + text);

    if (text.trim() === "India") {
        await dropdown1.locator("button").nth(i).click();
        break;
/*
Correct version of above lines to selct Indi afrom the select
await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay: 150});

const dropdown = page.locator(".ta-results");

await expect(dropdown).toBeVisible();

await dropdown.locator("button", {hasText: "India"}).click();
*/


   /* 
    text = await dropdown1.locator("button").nth(i).textContent();
    if(text === "India"){
        await dropdown1.locator("button").nth(i).click();
    } 
        */
    }
}
await expect(page.locator("//input[@class='input txt text-validated ng-untouched ng-pristine ng-valid']")).toHaveValue("shankariprabu111126@gmail.com");
//await page.locator(('div.user__name.mt-5').locator('div').nth(1).locator("a")).click();
//await page.locator('div.user__name.mt-5').getByRole('link').click();
/*await page.locator("div.user__name.mt-5")
    .locator("div")
    .nth(1)
    .locator("a")
    .click();
    */
await page.locator(".btnn").click();
await page.pause();
//const passwordError =  page.locator('div').filter({hastext: '*Password is required'});
/*await page.locator('div').filter({hastext: '*Password is required'});
await page.locator("//p[@class='login-wrapper-footer-text']").click()*/;
/*const [emailVisible, passwordVisible] = await Promise.any([emailError.isVisible, passwordError.isVisible]);
if (emailVisible || passwordVisible){
    await page.locator("//p[@class='login-wrapper-footer-text']").click();
} 
//const result = await ((emailError).isVisible() ||(passwordError).isVisible());
if(result){
await page.locator("//p[@class='login-wrapper-footer-text']").click();
}*/
//await page.waitForTimeout(5000);
});








//Comments to Note the explanations of this testcase
// const {test,expect}=require('@playwright/test');
// const { test, expect } = require('@playwright/test') imports the test and expect exports from the @playwright/test module using CommonJS 
// require() and object destructuring. test is used to define test cases, while expect is used to perform assertions.
//const playwright = require('@playwright/test');
/*
const test = playwright.test;
const expect = playwright.expect;
So Playwright gives us the module object, and we extract only test and expect from it. 
*/
/* HTML for line 6 to identify the 1st locator
<h1 _ngcontent-gep-c31="" class="title" style="" css="1">Practice Website for <em _ngcontent-gep-c31="">Rahul Shetty Academy</em> Students</h1>
*/