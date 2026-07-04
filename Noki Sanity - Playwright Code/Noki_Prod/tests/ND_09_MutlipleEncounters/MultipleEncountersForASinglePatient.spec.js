const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');
const stringSimilarity = require('string-similarity');
const path = require('path');
const os = require('os');

let browser, context, page, durationMs, transcribedTextEn;
let loginPage, patientPage;
let source = '', target = ''; 

const testData = {
  audioFiles: [
    'English_encounter 1.1.wav', // chest pain
    'English_Brainstroke.wav', // Migrain
    //'English_Pulmonary_3.23.wav',// breating
    'English_oncology_1.34.wav', // brain stroke
   // 'English_Migrain_3.10 (1).wav' // brest lumb
  ],
  // username: 'jaya.subhash@enliv.com',
  // password: '!!Enliv123',
  // lastname: 'Joan',
  username: 'snigdha.uppula@enliv.com',
  password: 'Nimmy@119',
  lastname: 'Meera',
  dob: '09-20-2002'
};

async function launchWithAudio(index) {
  const { browser: b, context: c, durationMs: d } = await launchBrowserWithFakeAudio(testData.audioFiles[index]);
  browser = b;
  context = c;
  durationMs = d;
  page = await context.newPage();     
  loginPage = new LoginPage(page);    
  patientPage = new PatientPage(page); 
try {
   const audioFilePath = path.resolve(os.homedir(), 'Downloads', testData.audioFiles[index]);
   transcribedTextEn = await transcribeWithWhisper(audioFilePath, 'en');
  console.log('Transcription in English:', transcribedTextEn);
} catch (error) {
  console.error('Whisper transcription failed:', error); 
  transcribedTextEn = ''; 
}
}


Given('launch the browser with audio for the first encounter', { timeout: 300000 }, async function () {
  await launchWithAudio(0);

});

Given('launch the browser with audio for the second encounter', { timeout: 300000 }, async function () {
  await launchWithAudio(1);
});

Given('launch the browser with audio for the third encounter', { timeout: 300000 }, async function () {
  await launchWithAudio(2);
});


Given('login to the application', { timeout: 20000 }, async function () {
  await loginPage.goto('https://demo.noki.ai/login');
  //  await loginPage.goto('https://app.noki.ai/login');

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

Then('Verify patient creation success message', { timeout: 30000 }, async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Patient Created Successfully');
});

Then('Check the consent checkbox', { timeout: 40000 }, async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the conversation for New encounter', { timeout: 200000 }, async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop the  conversation', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('no');
  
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


  Then('Stop and verify context carry forward confirmation', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('yes');
  
});

Then('Verify SOAP History Section with value {string}', { timeout: 20000 }, async (value) => {
  const boolValue = value.toLowerCase() === 'true';
  await patientPage.verifySOAPHistorySection(boolValue);
});

Then('Validate Section Lables in SOAP History', { timeout: 60000 }, async () => {
  await patientPage.soapHistoryLabels();
});

Then('Verify multiple encounters in Patient', { timeout: 20000 }, async () => {
  const count = await patientPage.verifyMultipleEncounters();
  // expect(count).toBe(2);
});

Then('Finalize encounter and verify view-only mode', { timeout: 20000 }, async () => {
  await patientPage.finalizeEncounter();
  
  const successMessage = await patientPage.verifyFinalizeSuccessMessage();
  expect(successMessage).toBe('Encounter Finalized Successfully');

  await patientPage.verifyFinalizeEncounter();
});

Then('Extract Original  transcript', { timeout: 30000 },  async function () {
  await patientPage.goToTranscriptTab();
  await patientPage.showOriginalTranscript();
  const originalTranscriptText = await patientPage.getOriginalTranscript();
   target = normalize(originalTranscriptText);
  console.log("\n--- target Transcript (Noki) ---\n", target);
});

Then('Extract Audio  transcript', { timeout: 30000 }, async function () {
if (!transcribedTextEn) {
    throw new Error('Whisper transcription failed. Cannot extract audio transcript.');
  }
   source = normalize(transcribedTextEn);
  console.log("\n--- source Transcript (Whisper) ---\n", source);
});

  Then('verify Orginal transcript matches with Audio transcript', { timeout: 30000 }, async function () {
  if (!source || !target) {
    throw new Error(`Source or Target transcript is undefined! Source: '${source}', Target: '${target}'`);
  }

  const similarity = stringSimilarity.compareTwoStrings(source, target);
  console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
  expect(similarity).toBeGreaterThan(0.60);
  console.log("Transcripts are sufficiently matching!");
});

Then('Close Browser' , { timeout: 20000 }, async function () {
	  await browser.close();
      console.log("Close the browser");

});