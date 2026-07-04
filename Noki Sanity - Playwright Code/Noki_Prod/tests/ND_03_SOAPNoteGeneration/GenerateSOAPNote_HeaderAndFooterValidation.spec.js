const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio } = require('../../utils/audioUtils');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');
const { allure } = require('allure-playwright');
const path = require('path');
const os = require('os');

let browser, context, page, durationMs;
let loginPage, patientPage;

const testData = {
  username: 'snigdha.uppula@enliv.com',
  password: 'Nimmy@119',
  lastname: 'Snigdha',
  dob: '09-20-2002'
};

const audioFileName = 'English_encounter_1.49.wav';
const audioPath = path.resolve(os.homedir(), 'Downloads', audioFileName);

Given('launch the browser', { timeout: 250000 }, async function () {
  const result = await launchBrowserWithFakeAudio(audioFileName);
  browser = result.browser;
  context = result.context;
  durationMs = result.durationMs;
  page = await context.newPage();

  loginPage = new LoginPage(page);
  patientPage = new PatientPage(page);
});

// Step Definitions
Given('login to the application', { timeout: 20000 }, async function () {
  await loginPage.goto('https://demo.noki.ai/login');
});

Then('Enter valid login credentials', { timeout: 20000 }, async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

Then('Navigate to the Patient page', { timeout: 20000 }, async function () {
  await patientPage.navigateToPatient();
});

Then('Create a new patient', { timeout: 20000 }, async function () {
  await patientPage.enterPatientDetails(testData.lastname, testData.dob);
});

Then('Verify patient creation success message', { timeout: 20000 }, async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Patient Created Successfully');
});

Then('Check the consent checkbox', { timeout: 20000 }, async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the conversation and wait for audio to complete', { timeout: 180000 }, async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop the  conversation', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('no');
  
});

Then('Verify SOAP note generated successfully', { timeout: 180000 }, async function () {
  await patientPage.waitForCleaningUpText();
  await patientPage.waitForStep1Text();
  await patientPage.waitForGeneratingNoteText();
  await patientPage.waitForStep2Text();

  const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Generated Successfully');
    await patientPage.validateSOAPNoteTabVisible();

});

Then('Validate SOAP note Section Lables', { timeout: 20000 }, async function () {
  await patientPage.validatePatientInfo();
  await patientPage.validateSOAPNoteHeaders();
  await patientPage.validateFooterButtons();
});
