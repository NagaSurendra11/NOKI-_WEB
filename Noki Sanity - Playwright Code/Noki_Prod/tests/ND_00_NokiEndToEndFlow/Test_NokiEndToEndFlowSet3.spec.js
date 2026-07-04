const { Given, Then, When, setDefaultTimeout} = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { exec } = require('child_process');
const dayjs = require('dayjs');
const stringSimilarity = require('string-similarity');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');


let browser, context, page, durationMs;
let loginPage, patientPage;
let sources = [];
let combinedSource = '';
let source = '', target = ''; 
let originalEncounterName, archivedEncounterName;
let copiedSOAP = '';
let printedFilePath;
let filePath1;


setDefaultTimeout(600000); 

const testData = {
  audioFiles: [

    //Day1

    'Diabetes_En1_conversation1.wav',
    'Diabetes_En1_conversation2.wav',
    'Diabetes_Encounter2_Followup.wav',
    'Migraine_Encounter3_DifferentProblem.wav',
    'HeyNoki_AdditionalInfo.wav',

    // Day2

    // 'Asthma_En1_conversation1.wav',
    // 'Asthma_En1_conversation2.wav',
    // 'Asthma_Encounter2_Followup.wav',
    // 'Sinusitis_Encounter3_DifferentProblem.wav',
    // 'HeyNoki_Objective.wav',

    // Day3

    // 'IronDeficiency_En1_conversation1.wav',
    // 'IronDeficiency_En1_conversation2.wav',
    // 'IronDeficiency_Encounter2_Followup.wav',
    // 'BackPain_Encounter3_DifferentProblem.wav',
    // 'HeyNoki_Subjective.wav',

    // Day4

    // 'Gastro_En1_conversation1.wav',
    // 'Gastro_En1_conversation2.wav',
    // 'Gastro_Encounter2_Followup.wav',
    // 'Hypothyroidism_Encounter3_DifferentProblem.wav',
    // 'HeyNoki_Subjective_1.wav',

    // Day5

    // 'Knee_En1_conversation1.wav',
    // 'Knee_En1_conversation2.wav',
    // 'Knee_Encounter2_Followup.wav',
    // 'Urinary_Encounter3_DifferentProblem.wav',
    // 'HeyNoki_PatientInfo.wav'

    //Second Encounter
    // 'English_oncology_1.34.wav'

  ],
  //  username: 'snigdha.uppula@enliv.com',
  // password: '!!Enliv123',
   username:
  //  'ruchitha.dasari@enliv.com', 
  // 'jaya.subhash@enliv.com',
  'snigdha.uppula@enliv.com',
    password: '!!Enliv123',
    // 'akshita.bastha@enliv.com ',
  //  'priyanka.kewat@enliv.com',
  //  'ruchitha.dasari@enliv.com',
//  'siva87q@gmail.com',
  // password: '!!Enliv1234',
  lastName: 'George',
  dob: '10-19-2008',
  patientTranscript:

// Day1
// "and also experiencing increased thirst and frequent urination for the past 3 months, along with unexplained fatigue and occasional blurred vision.",

// Day2
"and also experiencing recurrent episodes of wheezing and chest tightness for the past 6 months, especially triggered by dust exposure and physical exertion.",

// Day3
// "and also experiencing persistent tiredness and lightheadedness for the past 2 months, with shortness of breath on minimal exertion.",

// Day4
// "and also experiencing chronic knee pain and stiffness for the past 8 months, worsening with walking and climbing stairs.",

// Day5
// "and also experiencing frequent heartburn and acid regurgitation for the past 4 months, particularly after meals and while lying down.",

  
};

const selectedFolder = 'Day1';
// const filePath = path.join(os.homedir(), 'Downloads', selectedFolder, 'soap_output.txt');

async function launchWithAudio(index) {
    const audioFilePath = path.resolve(os.homedir(), 'Downloads', 'English' , 'Set3' , selectedFolder, testData.audioFiles[index]);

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
Given('launch the browser with audio for the first conversation', async function () {
  await launchWithAudio(0);

});

Given('launch the browser with audio for the second conversation', async function () {
  await launchWithAudio(1);
});

Given('launch the browser with audio for the second encounter', async function () {
  await launchWithAudio(2);
});

Given('launch the browser with audio for the third encounter', async function () {
  await launchWithAudio(3);
});
Given('launch the browser with audio for the Hey Noki Audio', async function () {
  await launchWithAudio(4);
});
Given('login to the application', async function () {
 await loginPage.goto('https://app.noki.ai/login');
  //  await loginPage.goto('https://demo.noki.ai/login');

});

Then('Enter valid login credentials', async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});

Then('Navigate to the Patient page', async function () {
  await patientPage.navigateToPatient();
});

Then('Create a new patient',  async function () {
  await patientPage.enterPatientDetails(testData.lastName, testData.dob);
});

Then('Verify patient creation success message',  async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Patient Created Successfully');
});

Then('Check the consent checkbox', async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the first conversation and wait for audio to complete',  async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop the  conversation',  async function () {
    await patientPage.stopConversation('no');
  
});

Then('Verify SOAP note generated steps',  async function () {
  await patientPage.waitForCleaningUpText();
  await patientPage.waitForStep1Text();
  await patientPage.waitForGeneratingNoteText();
  await patientPage.waitForStep2Text();
});

  Then('Verify SOAP note generated successfully',  async function () {
// const successMessage = await patientPage.getTostMessage();
// expect(successMessage).toContain('SOAP Note Generated Successfully');

 const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Generated Successfully');
await patientPage.validateSOAPNoteTabVisible();

});

Then('Validate SOAP note Section Lables',  async function () {
  await patientPage.clickOnSOAPNoteTab();
  await patientPage.validatePatientInfo();
  await patientPage.validateSOAPNoteHeaders();
  await patientPage.validateFooterButtons();
});


Then('Start the second conversation and wait for audio to complete', async function () {
  await patientPage.startAnotherConversation();
  await page.waitForTimeout(durationMs);
});

Then('Start the third conversation and wait for audio to complete',  async function () {
  await patientPage.startAnotherConversation();
  await page.waitForTimeout(durationMs);
});

Then('Verify SOAP Note Content For {string} Conversation', async function (label) {

    await patientPage.clickOnSOAPNoteTab();
  const map = { First: 0, Second: 1, Third: 2 };
  const index = map[label];
  if (index === undefined || !sources[index]) throw new Error(`Transcript for '${label}' not found.`);
  await patientPage.verifyConversationContentInSOAPNote(sources[index]);
});

Then('Verify SOAP Note Does Not Contain Content For {string} Conversation', async function (label) {

    await patientPage.clickOnSOAPNoteTab();

    const map = { First: 0, Second: 1, Third: 2 };
    const index = map[label];

    if (index === undefined || !sources[index]) {
      throw new Error(`Transcript for '${label}' not found.`);
    }

    await patientPage.verifyConversationContentNotInSOAPNote(sources[index]);
  }
);


Then('Verify SOAP Note Content In Social History Under Subjective Section', async function () {
  await patientPage.verifyContentInSocialHistory(sources[2]);
});

Then('Verify SOAP Note Content In Vitals Under Objective Section', async function () {
  await patientPage.verifyContentInVitals(sources[3]);
});

Then('Open the existing patient', async function () {
  await patientPage.openNewPatient();
});

Then('Search and Open the Created patient', async function () {
  await patientPage.SearchForNewPatient(testData.lastName);
});

Then('Click on new encounter', { timeout: 20000 }, async () => {
  await patientPage.newEncounter();
});

Then('Open existing Patient From Patient Page', { timeout: 20000 }, async function () {
  await patientPage.openPatient();
});

Then('Open the patient', async function () {
  await patientPage.openPatient();
});

Then('Start the conversation for New encounter', { timeout: 200000 }, async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop and verify context carry forward confirmation with Yes', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('yes');
  
});

Then('Stop and verify context carry forward confirmation with No', { timeout: 20000 }, async function () {
    await patientPage.stopConversation('no');
  
});

Then('Verify multiple conversations in the Transcript tab',  async function () {
  const { count, texts } = await patientPage.verifyMultipleConversationsInTranscript();
  expect(count).toBe(1);
  expect(texts).toContain('Conversation 2');
});


Then('Verify multiple conversations in the Encounter', async function () {
  const count = await patientPage.verifyMultipleConversationsInEncounter();
  expect(count).toBe(2);
});

Then('Extract Original  transcript',   async function () {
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

Then('Extract Audio  transcript', async function () {
 combinedSource = `${sources[4]}`.trim();
  console.log("\n--- Combined Source Transcript (Whisper) ---\n", combinedSource);
});

  Then('verify combined Audio transcript matches with Original transcript', async function () {
  if (!combinedSource || !target) {
    throw new Error(`CombinedSource or Target transcript is undefined! CombinedSource: '${combinedSource}', Target: '${target}'`);
  }

  const similarity = stringSimilarity.compareTwoStrings(combinedSource, target);
  console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
  expect(similarity).toBeGreaterThan(0.80); 
  console.log("Combined Audio transcripts sufficiently match with the Original browser transcript!");
});

Then('Validate CDSS, Transcript, and SOAP sections',  async () => {
  await patientPage.verifySectionsVisible();
});

When('Generate the {string} Template',  async (templateName) => {
  await patientPage.generateTemplate(templateName, `${templateName} Generated Successfully`);
});

Then('Validate {string} Tab',  async (templateName) => {
    await patientPage.verifyTemplateSection(templateName);

});

Then('Validate {string} Labels', async (templateName) => {
    await patientPage.verifyTabLabels(templateName);

});

Then('Regenerate the {string} template', async (templateName) => {
  await patientPage.regenerateTemplate(templateName, `${templateName} Regenerated Successfully`);
});

When('Hey Noki Manual Input {string} and Validate Success Message',  async (text) => {
  await patientPage.manualInput(text);
  const successMessage = await patientPage.getTostMessage();
  expect(successMessage).toContain('SOAP Note Updated Successfully');

  const expectedMatch = text.match(/add (.*)/i); 
  const extractedContent = expectedMatch ? expectedMatch[1].trim() : '';

  global.expectedContent = [extractedContent]; 
});

When('SOAP Note through Hey Noki Manual Input {string} and Validate Success Message', async (text) => {
  await patientPage.manualInput(text);
  const successMessage = await patientPage.getTostMessage();
  expect(successMessage).toContain('SOAP Note Updated Successfully');


  global.expectedContent = [text]; 
});


Then('Verify {string} section {string}', async function (sectionName, subSectionName) {
  await patientPage.verifySOAPNoteContent(sectionName, subSectionName, global.expectedContent);
});

Then('Validate {string} for newly added content',  async (templateName) => {
  await patientPage.verifyNewlyContent(global.expectedContent, templateName);
});

Then('Validate {string} for newly added transcript content',  async (templateName) => {
  await patientPage.verifyNewlyTranscriptContent(testData.patientTranscript, templateName);
});

When('Hey Noki Audio Voice Input and Validate Success Message', async () => {
 
    await patientPage.audioVoiceInput();
      await page.waitForTimeout(durationMs); 
  await patientPage.clickOnSendBtn();
 const successMessage = await patientPage.getTostMessage();
expect(successMessage).toContain('SOAP Note Updated Successfully');

  });

Then(
  'Validate for newly added content in {string} section {string} in the SOAP Note',
  { timeout: 180000 },
  async (sectionName, subSectionName) => {
    if (!sources || !sources[3]) {
      throw new Error("sources[3] is undefined or not loaded.");
    }

    console.log("Running validation with expected content:", sources[3]);

    await patientPage.verifyNewlySOAPNoteContent(sectionName, subSectionName, sources[3]);
  }
);



When('Open the encounter menu',  async () => {
  await patientPage.openEncounterMenu();
});

Then('Get the encounter name',  async () => {
  originalEncounterName = await patientPage.getEncounterName();
  console.log('Encounter Name:', originalEncounterName);
});

Then('Archive the encounter',  async () => {
  await patientPage.archiveEncounter();
  //await patientPage.closeEncounter();
});

Then('Navigate to archived encounters', async () => {
  await patientPage.navigateToArchivedEncounters();
});

Then('Archived encounter name should match the original',  async () => {
  archivedEncounterName = await patientPage.getArchivedEncounterName();
  console.log('Archived Encounter Name:', archivedEncounterName);
  expect(originalEncounterName).toBe(archivedEncounterName);
});

When('Restore the encounter',  async () => {
  await patientPage.restoreEncounter();
});

Then('Validate the Restored Encounter',  async () => {
  await patientPage.verifyRestoredEncounterVisible();
});

Then('Verify Encounter Finalized With Grey Out',  async () => {
  await patientPage.finalizeEncounter();
  
  const successMessage = await patientPage.verifyFinalizeSuccessMessage();
  expect(successMessage).toBe('Encounter Finalized Successfully');

  await patientPage.verifyFinalizeEncounter();
});

When('Edit patient transcript',  async function () {
  await patientPage.editPatientTranscript('Transcript data updated successfully', testData.patientTranscript);
});

When('Edit doctor transcript',  async function () {
  await patientPage.editDoctorTranscript('Transcript data updated successfully', testData.doctorTranscript);
});

Then('Regenerate the SOAP note',  async function () {
  await patientPage.regenerateSOAPNote('SOAP Note Regenerated Successfully');
});

Then('Verify {string} section',  async function (sectionName) {
  await patientPage.verifyNewSOAPNoteContent(sectionName, testData.patientTranscript);
});


Then('Verify objective section', async function () {
  await patientPage.verifyEditedContentInObjective(testData.doctorTranscript);
});

  Then('Verify Translate button is enable or not',  async () => {

        //  await patientPage.goToCDSSTab();
        //  await patientPage.verifyTranslateButtonState(false);
        //  await patientPage.goToTranscriptTab();
        //  await patientPage.verifyTranslateButtonState(false);

        await patientPage.goToSOAPNoteTab();

        await patientPage.verifyTranslateButtonState(true);

     });

  Then('Verify Translate Options As {string}',  async function (expectedString) {
  const expectedLanguages = expectedString.split(',').map(lang => lang.trim());
  await patientPage.verifyTranslateOptions(expectedLanguages);
});

     Then('Translate the SOAP note from {string} to {string}', async function (sourceLanguage, language) {
  await patientPage.selectTranslation(language, `Translate SOAP Note to ${language} Generated Successfully`);
      });

      Then('Validate Translated {string} SOAP Note Headers',  async function (language) {
  await patientPage.validateTranslatedSOAPNoteHeaders(language);
      });

Then('Copy SOAP Note',  async function () {
  copiedSOAP = await patientPage.CopySOAPNote();
});

Then('Write the SOAP content into a file and open Notepad in folder {string}', function (folderName) {
  const dirPath = path.join(
    'C:', 'Users', 'Snigdha.Uppula', 'Documents', 'Noki', 'SOAP Note', folderName, 'CopySOAP'
  );

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

   const dateStr = dayjs().format('DD-MM-YYYY');
   filePath1 = path.join(dirPath, `CopySOAP_${dateStr}.txt`);

  fs.writeFileSync(filePath1, copiedSOAP, 'utf-8');

  exec(`notepad "${filePath1}"`);
});

Then('Content in the file from folder {string} should match the copied SOAP', function (folderName) {


  const content = fs.readFileSync(filePath1, 'utf-8');

  if (content.trim() !== copiedSOAP.trim()) {
    throw new Error('Mismatch: File content does not match copied SOAP');
  }

  console.log('File content matches copied SOAP');
});

Then('Print the SOAP Note and save {string} in the {string} folder', async function (baseName, folderName) {
  printedFilePath = await patientPage.printSOAPNoteAndSaveWithDate(baseName, folderName);
});


Then('The printed SOAP file should exist in the {string} folder', function (folderName) {
  if (!fs.existsSync(printedFilePath)) {
    throw new Error(`File not found at expected location: ${printedFilePath}`);
  }

  console.log(`Verified: ${printedFilePath}`);
});

Then('Email SOAP Note',  async function () {
  await patientPage.emailSOAPNote('Email sent successfully');
});

Then('Validate SOAP Note in Email',  async function () {
  await patientPage.verifyEmailSOAPNote();
});

Then('Change to English if the current language is Spanish', async function () {
  await patientPage.navigateToChangeLanguage();
});

Then('Add Custom Field In SOAP Note Sections', async function () {
  await patientPage.addCustomFieldInPatientInfo();
  await patientPage.addCustomFieldInSubjective();
  await patientPage.addCustomFieldInObjective();
  await patientPage.addSubCustomFieldInObjective();
  await patientPage.addCustomFieldInAssessment();
  await patientPage.addCustomFieldInPlan();
  await patientPage.addCustomFieldInAdditionalInformation();
  await patientPage.addSubCustomFieldInAdditionalInformation();


});

Then('Add and Validate Quick Note', async function () {
  await patientPage.addQuickNote();
   await patientPage.validateAddedQuickNote();

});

Then('Verify SOAP History Section with value {string}', async (value) => {
  const boolValue = value.toLowerCase() === 'true';
  await patientPage.verifySOAPHistorySection(boolValue);
});

Then('Validate Section Lables in SOAP History', async () => {
  await patientPage.soapHistoryLabels();
});

Then('Verify multiple encounters in Patient', async () => {
  const count = await patientPage.verifyMultipleEncounters();
  expect(count).toBe(3);
});



Then('Close Browser' , async function () {
    await browser.close();
      console.log("Close the browser");
});