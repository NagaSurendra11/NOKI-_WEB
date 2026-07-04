const { Given, Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const path = require('path');
const os = require('os');
const fs = require('fs');
const stringSimilarity = require('string-similarity');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');


let browser, context, page, durationMs;
let loginPage, patientPage;
let sources = [];
let combinedSource = '';
let target = '';
let originalEncounterName, archivedEncounterName;
let copiedSOAP = '';

const testData = {
  audioFiles: [

    // 'ChestPain_encounter 1.wav',
    // 'ChestPain_En1_ Conversation1.wav',
    // 'ChestPain_En1-Conversation2.wav',

    // 'Frozen Shoulder -Encounter 1.wav',
    // 'Shoulder_En1_ Conversation1.wav',
    // 'Shoulder_En1_ Conversation2.wav',

    // 'Brainstroke - Encounter1.wav',
    // 'Brainstroke_En1_Conversation1.wav',
    // 'Brainstroke_En1_Conversation2.wav',

    // 'Migraine_encounter1.wav',
    // 'Migraine_En1_Conversation1.wav',
    // 'Migraine_En1_Conversation2.wav',

    'Fever_encounter 1.wav',
    'Fever_En1-Conversation1.wav',
    'Fever_En1-Conversation2.wav',
    'TestFile_1.wav'
  ],
  //  username: 'snigdha.uppula@enliv.com',
  // password: 'Nimmy@119',
 username: 'jaya.subhash@enliv.com',
  password: '!!Enliv123',
  lastName: 'Ava',
  dob: '11-16-2001',
  patientTranscript:
  "and also have Bronchitis since 2 years.",
  //'Left-sided adhesive capsulitis (frozen shoulder)',
};

const selectedFolder = 'Day5';
const filePath = path.join(os.homedir(), 'Downloads', selectedFolder, 'soap_output.txt');

async function launchWithAudio(index) {
    const audioFilePath = path.resolve(os.homedir(), 'Downloads', selectedFolder, testData.audioFiles[index]);

  const { browser: b, context: c, durationMs: d } = await launchBrowserWithFakeAudio(audioFilePath);
  browser = b;
  context = c;
  durationMs = d;
  page = await context.newPage();
  loginPage = new LoginPage(page);
  patientPage = new PatientPage(page);

  try {
    // const audioFilePath = path.resolve(os.homedir(), 'Downloads', selectedFolder , testData.audioFiles[index]);
    const transcribedTextEn = await transcribeWithWhisper(audioFilePath, 'en');
    console.log(`Transcription (Audio ${index + 1}):`, transcribedTextEn);
    sources[index] = normalize(transcribedTextEn);
  } catch (error) {
    console.error('Whisper transcription failed:', error);
    sources[index] = '';
  }
}

// Step Definitions
Given('launch the browser with audio for the first conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(0);

});

Given('launch the browser with audio for the second conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(1);
});

Given('launch the browser with audio for the third conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(2);
});

Given('launch the browser with audio for the Hey Noki Audio', { timeout: 300000 }, async function () {
  await launchWithAudio(3);
});

Given('login to the application', { timeout: 20000 }, async function () {
 await loginPage.goto('https://app.noki.ai/login');
  //  await loginPage.goto('https://demo.noki.ai/login');

});

Then('Enter valid login credentials', { timeout: 20000 }, async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

Then('Navigate to the Patient page', { timeout: 20000 }, async function () {
  await patientPage.navigateToPatient();
});

Then('Create a new patient', { timeout: 20000 }, async function () {
  await patientPage.enterPatientDetails(testData.lastName, testData.dob);
});

Then('Verify patient creation success message', { timeout: 20000 }, async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Patient Created Successfully');
});

Then('Check the consent checkbox', { timeout: 20000 }, async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the first conversation and wait for audio to complete', { timeout: 400000 }, async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop the  conversation', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('no');
  
});

Then('Verify SOAP note generated steps', { timeout: 300000 }, async function () {
  await patientPage.waitForCleaningUpText();
  await patientPage.waitForStep1Text();
  await patientPage.waitForGeneratingNoteText();
  await patientPage.waitForStep2Text();
});

  Then('Verify SOAP note generated successfully', { timeout: 50000 }, async function () {
// const successMessage = await patientPage.getTostMessage();
// expect(successMessage).toContain('SOAP Note Generated Successfully');

 const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Generated Successfully');
await patientPage.validateSOAPNoteTabVisible();


});

Then('Validate SOAP note Section Lables', { timeout: 20000 }, async function () {
  await patientPage.validatePatientInfo();
  await patientPage.validateSOAPNoteHeaders();
  await patientPage.validateFooterButtons();
});

Then('Start the second conversation and wait for audio to complete', { timeout: 200000 },async function () {
  await patientPage.startAnotherConversation();
  await page.waitForTimeout(durationMs);
});

Then('Start the third conversation and wait for audio to complete', { timeout: 200000 }, async function () {
  await patientPage.startAnotherConversation();
  await page.waitForTimeout(durationMs);
});

Then('Verify SOAP Note Content For {string} Conversation', async function (label) {
  const map = { First: 0, Second: 1, Third: 2 };
  const index = map[label];
  if (index === undefined || !sources[index]) throw new Error(`Transcript for '${label}' not found.`);
  await patientPage.verifyConversationContentInSOAPNote(sources[index]);
});

Then('Verify SOAP Note Content In Social History Under Subjective Section', async function () {
  await patientPage.verifyContentInSocialHistory(sources[2]);
});

Then('Verify SOAP Note Content In Vitals Under Objective Section', async function () {
  await patientPage.verifyContentInVitals(sources[3]);
});

Then('Open the existing patient', { timeout: 60000 },async function () {
  await patientPage.openNewPatient();
});

Then('Open the patient', { timeout: 30000 },async function () {
  await patientPage.openPatient();
});
Then('Verify multiple conversations in the Transcript tab', { timeout: 30000 }, async function () {
  const { count, texts } = await patientPage.verifyMultipleConversationsInTranscript();
  expect(count).toBe(2);
  expect(texts).toContain('Conversation 3');
  expect(texts).toContain('Conversation 2');
});


Then('Verify multiple conversations in the Encounter', { timeout: 30000 },async function () {
  const count = await patientPage.verifyMultipleConversationsInEncounter();
  expect(count).toBe(3);
});

Then('Extract Original  transcript', { timeout: 20000 },  async function () {
  await patientPage.goToTranscriptTab();
  await patientPage.showOriginalTranscript();
  const originalTranscriptText = await patientPage.getOriginalTranscript();
   target = normalize(originalTranscriptText);
  console.log("\n--- target Transcript (Noki) ---\n", target);
});


Then('Combine all extracted audio transcripts', async () => {
  combinedSource = `${sources[0]} ${sources[1]} ${sources[2]}`.trim();
  console.log("\n--- Combined Source Transcript (Whisper) ---\n", combinedSource);
});

  Then('verify combined Audio transcript matches with Original transcript', async function () {
  if (!combinedSource || !target) {
    throw new Error(`CombinedSource or Target transcript is undefined! CombinedSource: '${combinedSource}', Target: '${target}'`);
  }

  const similarity = stringSimilarity.compareTwoStrings(combinedSource, target);
  console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
  expect(similarity).toBeGreaterThan(0.85); 
  console.log("Combined Audio transcripts sufficiently match with the Original browser transcript!");
});

Then('Validate CDSS, Transcript, and SOAP sections', { timeout: 30000 }, async () => {
  await patientPage.verifySectionsVisible();
});

When('Generate the {string} Template', { timeout: 300000 }, async (templateName) => {
  await patientPage.generateTemplate(templateName, `${templateName} Generated Successfully`);
});

Then('Validate {string} Tab', { timeout: 180000 }, async (templateName) => {
    await patientPage.verifyTemplateSection(templateName);

});

Then('Validate {string} Labels', { timeout: 180000 }, async (templateName) => {
    await patientPage.verifyTabLabels(templateName);

});

Then('Regenerate the {string} template', { timeout: 250000 }, async (templateName) => {
  await patientPage.regenerateTemplate(templateName, `${templateName} Regenerated Successfully`);
});

When('Hey Noki Manual Input {string} and Validate Success Message', { timeout: 300000 }, async (text) => {
  await patientPage.manualInput(text);
  const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Updated Successfully');

  const expectedMatch = text.match(/add (.*)/i); 
  const extractedContent = expectedMatch ? expectedMatch[1].trim() : '';

  global.expectedContent = [extractedContent]; 
});


Then('Validate {string} for newly added content', { timeout: 180000 }, async (templateName) => {
  await patientPage.verifyNewlyContent(global.expectedContent, templateName);
});

When('Hey Noki Audio Voice Input and Validate Success Message', { timeout: 150000 }, async () => {
 
    await patientPage.audioVoiceInput();
      await page.waitForTimeout(durationMs); 
  await patientPage.clickOnSendBtn();
 const successMessage = await patientPage.getTostMessage();
expect(successMessage).toContain('SOAP Note Updated Successfully');

  });

Then(
  'Validate for newly added content in {string} section of the SOAP Note',
  { timeout: 180000 },
  async (sectionName) => {
    if (!sources || !sources[3]) {
      throw new Error("sources[4] is undefined or not loaded.");
    }

    console.log("Running validation with expected content:", sources[3]);

    await patientPage.verifyNewlySOAPNoteContent(sectionName, sources[3]);
  }
);



When('Open the encounter menu', { timeout: 20000 }, async () => {
  await patientPage.openEncounterMenu();
});

Then('Get the encounter name', { timeout: 30000 }, async () => {
  originalEncounterName = await patientPage.getEncounterName();
  console.log('Encounter Name:', originalEncounterName);
});

Then('Archive the encounter', { timeout: 30000 }, async () => {
  await patientPage.archiveEncounter();
  //await patientPage.closeEncounter();
});

Then('Navigate to archived encounters', { timeout: 30000 }, async () => {
  await patientPage.navigateToArchivedEncounters();
});

Then('Archived encounter name should match the original', { timeout: 20000 }, async () => {
  archivedEncounterName = await patientPage.getArchivedEncounterName();
  console.log('Archived Encounter Name:', archivedEncounterName);
  expect(originalEncounterName).toBe(archivedEncounterName);
});

When('Restore the encounter', { timeout: 20000 }, async () => {
  await patientPage.restoreEncounter();
});

Then('Validate the Restored Encounter', { timeout: 80000 }, async () => {
  await patientPage.verifyRestoredEncounterVisible();
});

Then('Verify Encounter Finalized With Grey Out', { timeout: 60000 }, async () => {
  await patientPage.finalizeEncounter();
  
  const successMessage = await patientPage.verifyFinalizeSuccessMessage();
  expect(successMessage).toBe('Encounter Finalized Successfully');

  await patientPage.verifyFinalizeEncounter();
});

When('Edit patient transcript', { timeout: 30000 }, async function () {
  await patientPage.editPatientTranscript('Transcript data updated successfully', testData.patientTranscript);
});

When('Edit doctor transcript', { timeout: 20000 }, async function () {
  await patientPage.editDoctorTranscript('Transcript data updated successfully', testData.doctorTranscript);
});

Then('Regenerate the SOAP note', { timeout: 300000 }, async function () {
  await patientPage.regenerateSOAPNote('SOAP Note Regenerated Successfully');
});

Then('Verify {string} section', { timeout: 20000 }, async function (sectionName) {
  await patientPage.verifyNewlySOAPNoteContent(sectionName, testData.patientTranscript);
});



Then('Verify objective section', { timeout: 20000 }, async function () {
  await patientPage.verifyEditedContentInObjective(testData.doctorTranscript);
});

  Then('Verify Translate button is enable or not', { timeout: 20000 }, async () => {

        //  await patientPage.goToCDSSTab();
        //  await patientPage.verifyTranslateButtonState(false);
        //  await patientPage.goToTranscriptTab();
        //  await patientPage.verifyTranslateButtonState(false);

        await patientPage.goToSOAPNoteTab();

        await patientPage.verifyTranslateButtonState(true);

     });

  Then('Verify Translate Options As {string}', { timeout: 20000 }, async function (expectedString) {
  const expectedLanguages = expectedString.split(',').map(lang => lang.trim());
  await patientPage.verifyTranslateOptions(expectedLanguages);
});

     Then('Translate the SOAP note from {string} to {string}', { timeout: 150000 }, async function (sourceLanguage, language) {
  await patientPage.selectTranslation(language, `Translate SOAP Note to ${language} Generated Successfully`);
      });

      Then('Validate Translated {string} SOAP Note Headers', { timeout: 20000 }, async function (language) {
  await patientPage.validateTranslatedSOAPNoteHeaders(language);
      });

Then('Verify Copy SOAP Note', { timeout: 20000 }, async function () {
  copiedSOAP = await patientPage.CopySOAPNote();
});

Then('Write the SOAP content into a file and open Notepad', function () {
  fs.writeFileSync(filePath, copiedSOAP);
  exec(`notepad "${filePath}"`);
});

Then('Content in the file should match the copied SOAP', function () {
  const content = fs.readFileSync(filePath, 'utf-8');

  if (content.trim() !== copiedSOAP.trim()) {
    throw new Error('Mismatch: File content does not match copied SOAP');
  }
    console.log('File content matches copied SOAP');

});


Then('Close Browser' , async function () {
    await browser.close();
      console.log("Close the browser");

});