const {test, expect } = require('@playwright/test');
const path = require('path');
const os = require('os');

test('Verifying Delete Encounters', async ({browser }) => {

  const context = await browser.newContext(); 
  const page = await context.newPage();

  // Login
  await page.goto('https://demo.noki.ai/login');

  await page.fill("//input[@name='email']", 'snigdha.uppula@enliv.com');
  await page.fill("//input[@type='password']", 'Nimmy@119');
  await page.click("//button[text()='Login']");
  await expect(page).toHaveURL(/dashboard|home/);

  // Starting new encounter
  await page.click("//span[text()='Dashboard']");
  await page.click("//div[text()='Start New Encounter']");
  await page.click("(//input[contains(@class,'PrivateSwitchBase-input')][@type='radio'])[1]");
  await page.click("//button[text()='Proceed']");

    // Consent + Start conversation

  await page.check("input#consent");
  await page.click("//button[text()='Start Conversation']");
  console.log("Conversation started. Waiting for audio to complete...");
  
  await page.waitForTimeout(20000); 

  //  Click Stop
  await page.click("//button[@aria-label='Stop']");
  await page.click("//button[normalize-space()='Yes']");

  //  Wait for SOAP generation
  await page.waitForSelector("//span[text()='Cleaning up conversation']", { state: 'visible' });
  await page.waitForSelector("//p[text()='Step 1 of 2']", { state: 'visible' });
  await page.waitForSelector("//span[text()='Generating SOAP note']", { state: 'visible' });
  await page.waitForSelector("//p[text()='Step 2 of 2']", { state: 'visible' });

  await page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  await expect(page.locator("//div[@role='alert']")).toHaveText('Not enough transcript to generate clinical notes. Your progress has been saved as a draft.');
  
  // verifying and  Deleting  Encounter
  await page.waitForSelector("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");
  await page.click("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");

  expect(await page.isVisible("(//div[text()='Draft Transcript'])[2]")).toBe(true);

  await page.click("(//div[text()='Draft Transcript']/following::*[contains(@data-testid,'DeleteIcon')])[2]");
  await page.click("//button[normalize-space()='Ok']");

  // verify deleted record
  
  expect(await page.isVisible("(//div[text()='Draft Transcript'])[2]")).toBe(false);
  await browser.close();
});
