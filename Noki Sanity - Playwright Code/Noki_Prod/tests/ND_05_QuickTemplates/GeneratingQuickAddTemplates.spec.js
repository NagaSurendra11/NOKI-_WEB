const {test, expect } = require('@playwright/test');
import { allure } from 'allure-playwright';
const path = require('path');
const os = require('os');

const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');

test('Generating And Regenerating Quick Templates For SOAP Note', async ({browser }) => {

    allure.suite('Generating Quick Templates Workflow Suite'); 
    allure.parentSuite('Noki Demo Functionality'); 
    allure.label('feature', 'Generating Quick Templates  Workflow');
    allure.severity('critical'); 
    allure.owner('Snigdha');


  const context = await browser.newContext(); 
  const page = await context.newPage();
  const loginPage = new LoginPage(page);
  const patientPage = new PatientPage(page);

  // Login
  await test.step('Navigating to login page', async () => {

    await loginPage.goto('https://demo.noki.ai/login');
    await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
    await expect(page).toHaveURL(/dashboard|home/);
  });

  // open patient

  await patientPage.openExistingPatient();

  // Wait for CDSS/Transcript/SOAP sections
    await patientPage.verifySectionsVisible();

  // Generating Quick Templates

  // Generate Templates
  await patientPage.generateTemplate('ICD & CPT codes', 'ICD & CPT codes Generated Successfully');
  await patientPage.generateTemplate('Care Plan with Explanation', 'Care Plan with Explanation Generated Successfully');
  await patientPage.generateTemplate('Feedback on Doctor Performance', 'Feedback on Doctor Performance Generated Successfully');
  await patientPage.generateTemplate('Referral Letter', 'Referral Letter Generated Successfully');

  
  await page.waitForTimeout(50000);

  // Regenerate Templates
  await patientPage.regenerateTemplate('ICD & CPT codes', 'ICD & CPT codes Regenerated Successfully');
  await patientPage.regenerateTemplate('Care Plan with Explanation', 'Care Plan with Explanation Regenerated Successfully');
  await patientPage.regenerateTemplate('Feedback on Doctor Performance', 'Feedback on Doctor Performance Regenerated Successfully');
  await patientPage.regenerateTemplate('Referral Letter', 'Referral Letter Regenerated Successfully');

  await browser.close();
});
