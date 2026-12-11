const {test} = require('@playwright/test');
test('EndToEndApplicationAutomation',async function({browser}){
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://www.rahulshettyacademy.com/client/#/auth/login');  //The URL we are going use for our practise is https://www.rahulshettyacademy.com/client/#/auth/login
await page.locator((".ng-pristine[id*='userEmail']")).fill('shankariprabu111126@gmail.com');
await page.locator((".ng-pristine[id*='userPass']")).fill("Mypassword");
//await page.locator((".ng-pristine[type*='submit']")).click();
//await page.locator(("a[class='forgot-password-link']")).click();

await page.locator(("p[class='login-wrapper-footer-text']")).click();
await page.locator("#firstName").fill('Shankari');
await page.locator("#lastName").fill('Prabu');
await page.locator("#userEmail").fill('shankariprabu@gmail.com');
await page.locator("#userMobile").fill('9449910113');
await page.locator("select[class='custom-select ng-untouched ng-pristine ng-valid']").selectOption('Student');//There are 2 types of dropdowns, static and dynamic
//Static drops have tag starts with select and inside the option will be listed.
await page.locator("input[value='Female']").click();
await page.locator("input[id='userPassword']").fill('I4prabu*123#');
await page.locator("input[id='confirmPassword']").fill('I4prabu*123#');
await page.locator("input[type='checkbox']").click();
await page.locator("input[name='login']").click();
await page.waitForTimeout(5000);
});