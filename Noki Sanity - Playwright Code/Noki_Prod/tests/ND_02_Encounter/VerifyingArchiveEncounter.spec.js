const {test, expect } = require('@playwright/test');
const path = require('path');
const os = require('os');

test('Verifying Archive Encounters', async ({browser }) => {

  const context = await browser.newContext(); 
  const page = await context.newPage();

  // Login
  await page.goto('https://demo.noki.ai/login');

  await page.fill("//input[@name='email']", 'snigdha.uppula@enliv.com');
  await page.fill("//input[@type='password']", 'Nimmy@119');
  await page.click("//button[text()='Login']");
  await expect(page).toHaveURL(/dashboard|home/);

  // Openining patient
  await page.click("//span[text()='Dashboard']");
  await page.click("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[1]");
  
  // Archiving Encounter
  await page.waitForSelector("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");

  await page.click("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");
  const encounterName = await page.locator('(//*[@id="collapse0"]//li//div[@style="position: relative;"]//p)[2]').innerText();
  console.log('Encounter Name:', encounterName);

  await page.waitForTimeout(10000); 

// restoring archivered encounter
  await page.click("(//button[contains(@aria-label,'Archive Encounter')])[2]");
  await page.click("//button[normalize-space()='Ok']");
  await page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  await expect(page.locator("//div[@role='alert']")).toHaveText('Encounter Archived Successfully');

  await page.click("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");

  // verifying Archived encounter

  await page.click("//a//span[text()='Settings']");
  await page.click("//span[normalize-space()='Go to Archived Encounters']");
  await page.waitForSelector("//div[@role='row'][@row-id='0']//div[2]", { state: 'visible' });
  const archiveEncounterName = await page.locator("//div[@role='row'][@row-id='0']//div[2]").innerText();
  console.log('Archive Encounter Name:', archiveEncounterName);

  expect(encounterName).toBe(archiveEncounterName);

  // restore encounter

  await page.click("//button[contains(@aria-label,'Restore Encounter')]");
  await page.click("//button[normalize-space()='Ok']");
  await page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  await expect(page.locator("//div[@role='alert']")).toHaveText('Encounter Restored Successfully');

// verify restored encounter in patient screen

  await page.click("//span[text()='Dashboard']");
  await page.click("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[1]");
  await page.click("//button[contains(@class,'css-10x7iay')]//*[name()='svg']");

  await page.waitForSelector('(//*[@id="collapse0"]//li//div[@style="position: relative;"]//p)[2]', { state: 'visible' });

  expect(await page.isVisible('(//*[@id="collapse0"]//li//div[@style="position: relative;"]//p)[2]')).toBe(true);

 
  await browser.close();
});
