const {test, expect}=require('@playwright/test'); //playwright module contains test
test('Features Practise Playwright Test',async function({browser}){       //first argument function name, second argument will be the actual code within curly braces
    //test annotation comes from playright/test module
    //if there are s lines inside the function, then all 3 lines will try to execute at a time. that is asyncronous.
    //in each step we need to tell explicitly to wait until the current line is completed. For that the function should have 'async' keyword and 'await' keyword inside the function.
    //It is a ananomous function, even function keyword can be omitted.
    //browser is one of the global fixture used in playwright which is available for each test annotation.
    //to invoke browser we this 'browser' fixture. fixtures are global fixture which are available across the playwright project.
    //browser-->cookies/plugins
 const context=await browser.newContext(); //one new browser context has been created, browser window is opened
 const page=await context.newPage(); //actual page will be created using newPage method.
const username = page.locator('#username');
const password = page.locator('#password');
const radioSelectLgnpage = page.locator('.radiotextsty');
const dropdownLgnpage = page.locator("select.form-control");//static dropdown using the select tag and class name  used to identify uniquely. and inside dropdown 
//we select the option using 23rd line selectOption method and the value attribues value like <option value="search-alias=alexa-skills">Alexa Skills</option>
const checkboxLgnpage = page.locator("#terms");
const buttonLgnpage = page.locator("#signInBtn");
const blinkingText1 = page.getByRole('link',{name: 'Free Access to InterviewQues/ResumeAssistance/Material'});//below locator is alternative to this
//const documentLink = page.locator("[href*='document-request']");
const blinkingText2 = page.getByRole('link',{name:'Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire'});
await page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
await username.fill('rahulshettyacademy');
await password.fill('Learning@830$3mK2');
await radioSelectLgnpage.last().click(); // to select radio but choose the selector correctly in this case two radio buttons were thr to select, so method first used 
//to choose the admin or user.
console.log((await radioSelectLgnpage.last()).isChecked());
await expect (radioSelectLgnpage.last()).toBeChecked();
await dropdownLgnpage.selectOption("Consultant");
await page.waitForTimeout(1000);
await page.locator('#okayBtn').click();
await checkboxLgnpage.click();
await expect (checkboxLgnpage).toBeChecked();
await blinkingText1.click();
await buttonLgnpage.click();
await checkboxLgnpage.uncheck();
expect(await (checkboxLgnpage.isChecked())).toBeFalsy(); //await is required where the actual action is performed. So it is coming after expect.
await expect
await page.waitForTimeout(5000);

});
  