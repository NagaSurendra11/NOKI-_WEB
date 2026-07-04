const { test, expect } = require('@playwright/test');
import { allure } from 'allure-playwright';
const { launchBrowserWithFakeAudio } = require('../../utils/audioUtils');

const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');



test('Translate SOAP Note From English To Spanish', async () => {
  allure.suite('SOAP Note Translation Scenarios Suite'); 
  allure.parentSuite('Noki Demo Functionality'); 
  allure.label('feature', 'Translation Scenarios Workflow');
  allure.severity('critical'); 
  allure.owner('Snigdha');

  const { browser, context, durationMs } = await launchBrowserWithFakeAudio('English_encounter_2.10.wav');
  const page = await context.newPage();

  const loginPage = new LoginPage(page);
  const patientPage = new PatientPage(page);

  // Navigate to the login page

  await test.step('Navigating to login page', async () => {

    await loginPage.goto('https://demo.noki.ai/login');
    await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
    await expect(page).toHaveURL(/dashboard|home/);
  });

  await test.step('Navigating to Patient page', async () => {

  await patientPage.navigateToPatient();
});

await test.step('Creating Patient', async () => {

  await patientPage.enterPatientDetails('Snigdha', '09-20-2002');
    const successMessage = await patientPage.verifyPatientSuccessMessage();
    expect(successMessage).toBe('Patient Created Successfully');
  });

    await test.step('Consent, Start Conversation And Stop Conversation', async () => {

      await patientPage.checkConsentCheckbox();
      await patientPage.startConversation();
      console.log("Conversation started. Waiting for audio to complete...");

      await page.waitForTimeout(durationMs);
     
      await patientPage.stopConversation('no');
    });

    await test.step('SOAP Note Generation', async () => {

    //  await test.step('Verify SOAP note generation process', async () => {

      await patientPage.waitForCleaningUpText();
      await patientPage.waitForStep1Text();
      await patientPage.waitForGeneratingNoteText();
      await patientPage.waitForStep2Text();
      
      const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
      expect(successMessage).toBe('SOAP Note Generated Successfully')
  
    await patientPage.validateSOAPNoteTabVisible();
   
    });

    //  await test.step('Verify Translate  button is enable or not', async () => {

    //      await patientPage.goToCDSSTab();
    //      await patientPage.verifyTranslateButtonState(false);
    //      await patientPage.goToTranscriptTab();
    //      await patientPage.verifyTranslateButtonState(false);

    //     await patientPage.goToSOAPNoteTab();

    //     await patientPage.verifyTranslateButtonState(true);

    //  });

     await test.step('Translate English to Spanish', async () => {

     await patientPage.verifyTranslation("Spanish","Translate SOAP Note to Spanish Generated Successfully");

    await patientPage.validateTranslatedSOAPNoteHeaders();

  //   await patientPage.verifyTranslatedPatientDetails({
  //  name: "Nombre", age: "Edad", gender: "Género", date: "Fecha del Encuentro"});

      });
  await browser.close();
});
