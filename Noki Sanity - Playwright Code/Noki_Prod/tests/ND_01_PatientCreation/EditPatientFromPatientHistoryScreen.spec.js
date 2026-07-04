const { test, expect } = require('@playwright/test');
import { allure } from 'allure-playwright';

const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');


test('Edit Patient from patient history screen', async ({ browser }) => {
  allure.suite('Patient Workflow Suite'); 
  allure.parentSuite('Noki Demo Functionality'); 
  allure.label('feature', 'Patient Workflow');
  allure.severity('critical'); 
  allure.owner('Snigdha');

  const context = await browser.newContext();
  const page = await context.newPage();
  
  const loginPage = new LoginPage(page);
  const patientPage = new PatientPage(page);

  // Navigate to the login page

  await test.step('Navigating to login page', async () => {

    await loginPage.goto('https://demo.noki.ai/login');
    await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
    await expect(page).toHaveURL(/dashboard|home/);
  });

  await test.step('Edit existing patient', async () => {

    await patientPage.editPatientFromPatientScreen("Snigdha Uppula");
  });

  await test.step('Verifying patient updation success message', async () => {

    const successMessage = await patientPage.verifyPatientSuccessMessage();
    expect(successMessage).toBe('Patient Updated Successfully');
    

  });

  await browser.close();
});
