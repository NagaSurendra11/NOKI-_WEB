const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const path = require('path');
const os = require('os');
const stringSimilarity = require('string-similarity');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');

let browser, context, page, durationMs, transcribedTextEn;
let loginPage, patientPage;

let source = '', target = ''; 

const testData = {
  username: 'jaya.subhash@enliv.com',
  password: '!!Enliv123',
  lastname: 'Robert',
  dob: '09-20-2002'
};

const audioFileName = 'English_encounter_1.49.wav';
const audioPath = path.resolve(os.homedir(), 'Downloads', audioFileName);

Given('launch the browser with audio for the first conversation', { timeout: 250000 }, async function () {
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
  await loginPage.goto('https://app.noki.ai/login');
});

Then('Enter valid login credentials', { timeout: 30000 }, async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

Then('Navigate to the Patient page', { timeout: 20000 }, async function () {
  await patientPage.navigateToPatient();
});

Then('Create a new patient', { timeout: 20000 }, async function () {
  await patientPage.enterPatientDetails(testData.lastname, testData.dob);
});

Then('Verify patient creation success message', { timeout: 30000 }, async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Patient Created Successfully');
});

Then('Check the consent checkbox', { timeout: 20000 }, async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the first conversation and wait for audio to complete', { timeout: 180000 }, async function () {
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

Then('Extract Original  transcript', { timeout: 20000 },  async function () {
  await patientPage.goToTranscriptTab();
  await patientPage.showOriginalTranscript();
  const originalTranscriptText = await patientPage.getOriginalTranscript();
   target = normalize(originalTranscriptText);
  console.log("\n--- target Transcript (Noki) ---\n", target);
});

Then('Extract Audio  transcript', { timeout: 20000 }, async function () {
if (!transcribedTextEn) {
    throw new Error('Whisper transcription failed. Cannot extract audio transcript.');
  }
   source = normalize(transcribedTextEn);
  console.log("\n--- source Transcript (Whisper) ---\n", source);
});

  Then('verify Orginal transcript matches with Audio transcript', async function () {
  if (!source || !target) {
    throw new Error(`Source or Target transcript is undefined! Source: '${source}', Target: '${target}'`);
  }

  const similarity = stringSimilarity.compareTwoStrings(source, target);
  console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
  expect(similarity).toBeGreaterThan(0.90);
  console.log("Transcripts are sufficiently matching!");
});


Then('close the browser', { timeout: 20000 }, async function () {
  await browser.close();
});
