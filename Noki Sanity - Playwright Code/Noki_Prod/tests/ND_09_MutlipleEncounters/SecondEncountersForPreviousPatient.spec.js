const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');
const path = require('path');
const os = require('os');
const stringSimilarity = require('string-similarity');

let browser, context, page, durationMs;
let loginPage, patientPage;
let source = '', target = ''; 

const testData = {
  //  username: 'snigdha.uppula@enliv.com',
   username: 'jaya.subhash@enliv.com',
  password: '!!Enliv123',
  // username: 'akshita.bastha@enliv.com',
  // password: '!!Enliv1234',
  lastname: 'Dolly',
  dob: '09-20-2002'
};

const audioFileName = 'English_oncology_1.34.wav';
const audioPath = path.resolve(os.homedir(), 'Downloads', audioFileName);

Given('launch the browser with audio for the second encounter', { timeout: 250000 }, async function () {
  const result = await launchBrowserWithFakeAudio(audioFileName);
  browser = result.browser;
  context = result.context;
  durationMs = result.durationMs;
  page = await context.newPage();

  loginPage = new LoginPage(page);
  patientPage = new PatientPage(page);

  try {
  transcribedTextEn = await transcribeWithWhisper(audioPath, 'en');
  console.log('Transcription in English:', transcribedTextEn);
} catch (error) {
  console.error('Whisper transcription failed:', error); 
  transcribedTextEn = ''; 
}
});



Given('login to the application', { timeout: 20000 }, async function () {
  // await loginPage.goto('https://demo.noki.ai/login');
   await loginPage.goto('https://app.noki.ai/login');

});

Then('Enter valid login credentials', { timeout: 20000 }, async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

Then('Open existing Patient From Patient Page', { timeout: 20000 }, async function () {
  await patientPage.openPatient();
});

Then('Open Patient From Start New Encounter', { timeout: 30000 },async function () {
  await patientPage.openPatientFromstartNewEncounter();
});

Then('Open the existing patient', { timeout: 60000 },async function () {
  await patientPage.openNewPatient();
});

Then('Click on new encounter', { timeout: 20000 }, async () => {
  await patientPage.newEncounter();
});

Then('Check the consent checkbox', { timeout: 40000 }, async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the conversation for New encounter', { timeout: 200000 }, async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop and verify context carry forward confirmation', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('yes');
  
});

Then('Verify SOAP note generated successfully', { timeout: 300000 }, async function () {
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


Then('Verify SOAP History Section with value {string}', { timeout: 20000 }, async (value) => {
  const boolValue = value.toLowerCase() === 'true';
  await patientPage.verifySOAPHistorySection(boolValue);
});

Then('Validate Section Lables in SOAP History', { timeout: 40000 }, async () => {
  await patientPage.soapHistoryLabels();
});

Then('Verify multiple encounters in Patient', { timeout: 20000 }, async () => {
  const count = await patientPage.verifyMultipleEncounters();
  expect(count).toBe(2);
});

Then('Finalize encounter and verify view-only mode', { timeout: 20000 }, async () => {
  await patientPage.finalizeEncounter();
  
  const successMessage = await patientPage.verifyFinalizeSuccessMessage();
  expect(successMessage).toBe('Encounter Finalized Successfully');

  await patientPage.verifyFinalizeEncounter();
});

Then('Close Browser' , { timeout: 20000 }, async function () {
	  await browser.close();
      console.log("Close the browser");

});