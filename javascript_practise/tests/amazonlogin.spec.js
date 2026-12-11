//const {test}=require('@playwrite/test');  --> This line contains error as im new to playwright
const {test}=require('@playwright/test'); //playwright module contains test
test('Second Playwright Test',async function({browser}){       //first argument function name, second argument will be the actual code within curly braces
    //test annotation comes from playright/test module
    //if there are s lines inside the function, then all 3 lines will try to execute at a time. that is asyncronous.
    //in each step we need to tell explicitly to wait until the current line is completed. For that the function should have 'async' keyword and 'await' keyword inside the function.
    //It is a ananomous function, even function keyword can be omitted.
    //browser is one of the global fixture used in playwright which is available for each test annotation.
    //to invoke browser we this 'browser' fixture. fixtures are global fixture which are available across the playwright project.
    //browser-->cookies/plugins
 const context=await browser.newContext(); //one new browser context has been created, browser window is opened
 const page=await context.newPage(); //actual page will be created using newPage method.
await page.goto("https://www.amazon.in"); //heare we are trying to access tge web ppage by passing the url
//(await page).hover('#nav-link-accountList');
//await page.hover('#nav-link-accountList nav-link-accountList-nav-line-1');
await page.locator('//button[text()="Continue shopping"]').click();//Once the  page is loaded locate the button component in html page using xpath selector
//await page.hover('#nav-link-accountList-nav-line-1'); 
//(await page).locator('span:text("Sign in")').click();
//await page.getByText('Sign in').click();
//await page.locator('text=Hello, sign in').click();
await page.waitForTimeout(5000);
await page.hover('#nav-link-accountList-nav-line-1');
//(await page).locator('span:text("Sign in")').click();
//await page.getByText('Sign in').click();
await page.locator('text=Hello, sign in').click();
await page.waitForTimeout(5000);
await page.locator('#ap_email_login').fill('9449910113');
await page.locator('.a-button-input').click();
await page.waitForTimeout(5000);
//i'm stopping the script here because we need passkey or otp dynamically to enter into the next page.
});