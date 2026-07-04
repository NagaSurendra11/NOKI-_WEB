const { test, expect } = require('@playwright/test');
import { allure } from 'allure-playwright';
const { launchBrowserWithFakeAudio } = require('../../utils/audioUtils');

const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');

test('Existing Patient SOAP note generation and Content Validation', async () => {
  allure.suite('SOAP Note Generation Suite'); 
  allure.parentSuite('Noki Demo Functionality'); 
  allure.label('feature', 'SOAP Note Generation For Existing Patient Workflow');
  allure.severity('critical'); 
  allure.owner('Snigdha');

  const { browser, context, durationMs } = await launchBrowserWithFakeAudio('English_encounter_1.49.wav');


  const page = await context.newPage();

  const loginPage = new LoginPage(page);
  const patientPage = new PatientPage(page);

  // Navigate to the login page

  await test.step('Navigating to login page', async () => {

    await loginPage.goto('https://demo.noki.ai/login');
    await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
    await expect(page).toHaveURL(/dashboard|home/);
   });

    await test.step('Opening existing Patient from dashboard', async () => {

   await patientPage.openExistingDraftPatient();
   });

    await test.step('Resume Conversation And Stop Conversation', async () => {

      await patientPage.resumeConversation();
      console.log("Conversation started. Waiting for audio to complete...");

      await page.waitForTimeout(durationMs);
     
      await patientPage.stopConversation('no');
    });

    await test.step('SOAP Note Generation', async () => {

      await patientPage.waitForCleaningUpText();
      await patientPage.waitForStep1Text();
      await patientPage.waitForGeneratingNoteText();
      await patientPage.waitForStep2Text();
      
      const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
      expect(successMessage).toBe('SOAP Note Generated Successfully')
  
    await patientPage.validateSOAPNoteTabVisible();
    await patientPage.validatePatientInfo();
    await patientPage.validateSOAPNoteHeaders();
    await patientPage.validateFooterButtons();
    });

      console.log("All validations passed.");

  await browser.close();
});
