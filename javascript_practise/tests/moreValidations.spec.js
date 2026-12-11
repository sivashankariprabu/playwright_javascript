const { test, expect } = require('@playwright/test');

test('Popup validation', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Practise Page loaded successfully', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

 // await page.goto('http://google.com');
 // await page.goBack();
  //await page.goForward();
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click();
  await expect(page.locator("#displayed-text")).not.toBeVisible();
  //await page.pause();
  page.on('dialog', async dialog => {dialog.accept();});
  await page.locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();
  await page.locator(".mouse-hover-content").locator("a", { hasText: "Top" }).click();
//  await page.pause();
//   await page.locator("#opentab").click();
//   const [newPage] = await Promise.all([
//     page.waitForEvent('popup'),
//     page.locator("#opentab").click()
//   ]);
//   console.log(await newPage.title());
//   await newPage.close();
//   await page.pause();
const framePage = await page.frameLocator("#courses-iframe");
//await framePage.locator("li a[href*='lifetime-access']:visible").click();
//await expect(framePage.locator("h2:has-text('Master Selenium WebDriver in simple Python language')")).toBeVisible();
//await framePage.getByText("Home").click();  not correct way to click on the link inside the frame
await framePage.locator('a:has-text("Home")');
const frameContent = await framePage.locator("body").textContent();
frameContent.split(" ").forEach((text) => {
    console.log("Option : " + text);    
});
console.log(frameContent.split(" ")[1]);
});

test('Check website navigation', async ({ page }) => {
  const response = await page.goto(
    'https://rahulshettyacademy.com/AutomationPractice/',
    { waitUntil: 'commit', timeout: 60000 }
  );

  console.log('HTTP status:', response?.status());
  console.log('Current URL:', page.url());
});