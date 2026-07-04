const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio } = require('../../../utils/audioUtils');
const { LoginPage } = require('../../../pages/LoginPage');
const { PatientPage } = require('../../../pages/PatientPage');
const testData = require('../../testData'); // Import central test data

let browser, context, page, durationMs;
let loginPage, patientPage;

const testData = {
  username: 'snigdha.uppula@enliv.com',
  password: 'Nimmy@119',
  lastname: 'Dolly',
  dob: '03-30-2002',

  patientTranscript: "Asthma is common on my dad’s side. I had mild symptoms as a child but nothing serious recently.",
  doctorTranscript: "Her blood group is B positive. Today’s vitals are normal with a blood pressure of 120 over 80 and a heart rate of 72. The patient is currently taking Paracetamol 500 milligrams for mild fever. They have a known allergy to peanuts which causes mild hives. I’m referring the patient to a pulmonologist for further evaluation of respiratory symptoms.",
  additionalInfo: {
    Medications: 'The patient is currently taking Paracetamol 500 milligrams for mild fever.',
    Allergies: 'They have a known allergy to peanuts which causes mild hives.',
    Referral: 'I’m referring the patient to a pulmonologist.'
  }
};

const audioFileName = 'English_encounter_2.10.wav';
const audioPath = path.resolve(os.homedir(), 'Downloads', audioFileName);

Given('launch the browser with fake audio', { timeout: 250000 }, async function () {
  const result = await launchBrowserWithFakeAudio(audioFileName);
  browser = result.browser;
  context = result.context;
  durationMs = result.durationMs;
  page = await context.newPage();

  loginPage = new LoginPage(page);
  patientPage = new PatientPage(page);
});

Given('login to the application', async function () {
  await loginPage.goto('https://demo.noki.ai/login');
  await loginPage.login(testData.login.username, testData.login.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

When('start conversation from patient screen', async function () {
  await patientPage.startConversationFromPatient();
  await page.waitForTimeout(durationMs);
});

When('stop the conversation', async function () {
  await patientPage.stopConversation('no');
});

Then('verify SOAP note generated successfully', async function () {
  await patientPage.waitForCleaningUpText();
  await patientPage.waitForStep1Text();
  await patientPage.waitForGeneratingNoteText();
  await patientPage.waitForStep2Text();
  const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Generated Successfully');
});

When('edit patient transcript', async function () {
  await patientPage.editPatientTranscrtipt('Transcript data updated successfully', testData.patientTranscript);
});

When('edit doctor transcript', async function () {
  await patientPage.editDoctorTranscrtipt('Transcript data updated successfully', testData.doctorTranscript);
});

When('regenerate the SOAP note', async function () {
  await patientPage.regenerateSOAPNote('SOAP Note Regenerated Successfully');
  await page.waitForTimeout(5000);
});

Then('verify subjective section', async function () {
  await patientPage.verifyEditedContentInSubjective(testData.patientTranscript);
});

Then('verify objective section', async function () {
  await patientPage.verifyEditedContentInObjective(testData.doctorTranscript);
});

Then('verify additional info section', async function () {
  await patientPage.verifyEditedContentInAdditionalInfo('Medications', testData.additionalInfo.Medications);
  await patientPage.verifyEditedContentInAdditionalInfo('Allergies', testData.additionalInfo.Allergies);
  await patientPage.verifyEditedContentInAdditionalInfo('Referral', testData.additionalInfo.Referral);
});

Then('close the browser', async function () {
  await browser.close();
});
