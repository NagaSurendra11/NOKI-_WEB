const { Given, Then, When} = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisper, normalize } = require('../../utils/audioUtils');
const path = require('path');
const os = require('os');
const stringSimilarity = require('string-similarity');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage');

let browser, context, page, durationMs;
let loginPage, patientPage;

let target  = '';               
let source1 = '';              
let source2 = '';             
let source3 = '';            
let combinedSource = '';  

const testData = {
  audioFiles: [
    'English_encounter 1.1.wav',
    'English_Encounter 1.2.wav',
   // 'English_Encounter 1.4.wav',
    'English_Encounter 1.3.wav'
  ],
  username: 'snigdha.uppula@enliv.com',
  password: 'Nimmy@119',
  lastname: 'Uppula',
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
    const transcribedTextEn = await transcribeWithWhisper(audioFilePath, 'en');
    console.log(`Transcription in English for Audio ${index + 1}:`, transcribedTextEn);

    // Save each audio transcription separately:
    if (index === 0) {
      source1 = normalize(transcribedTextEn);
    } else if (index === 1) {
      source2 = normalize(transcribedTextEn);
    } else if (index === 2) {
      source3 = normalize(transcribedTextEn);
    }

  } catch (error) {
    console.error('Whisper transcription failed:', error); 
    if (index === 0) source1 = ''; 
    if (index === 1) source2 = ''; 
    if (index === 2) source3 = ''; 
  }
}

Given('launch the browser with audio for the first conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(0);

});

Given('launch the browser with audio for the second conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(1);
});

Given('launch the browser with audio for the third conversation', { timeout: 300000 }, async function () {
  await launchWithAudio(2);
});


Given('login to the application', { timeout: 20000 }, async function () {
  await loginPage.goto('https://demo.noki.ai/login');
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

Then('Verify patient creation success message', { timeout: 20000 }, async function () {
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

Then('Verify SOAP Note Content In Family History Under Subjective Section', async function () {
  await patientPage.verifyContentInFamilyHistory(source2);
});

Then('Verify SOAP Note Content In Social History Under Subjective Section', async function () {
  await patientPage.verifyContentInSocialHistory(source2);
});

Then('Verify SOAP Note Content In Vitals Under Objective Section', async function () {
  await patientPage.verifyContentInVitals(source3);
});

Then('Open the existing patient', { timeout: 30000 },async function () {
  await patientPage.openExistingPatient();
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


Then('Combine all extracted audio transcripts', async function () {
  combinedSource = source1 + ' ' + source2 + ' ' + source3; // space-separated
  console.log("\n--- Combined Source Transcript (Whisper) ---\n", combinedSource);
});

  Then('verify combined Audio transcript matches with Original transcript', async function () {
  if (!combinedSource || !target) {
    throw new Error(`CombinedSource or Target transcript is undefined! CombinedSource: '${combinedSource}', Target: '${target}'`);
  }

  const similarity = stringSimilarity.compareTwoStrings(combinedSource, target);
  console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
  expect(similarity).toBeGreaterThan(0.90); 
  console.log("Combined Audio transcripts sufficiently match with the Original browser transcript!");
});

Then('Validate CDSS, Transcript, and SOAP sections', { timeout: 30000 }, async () => {
  await patientPage.verifySectionsVisible();
});

When('Generate the {string} template', { timeout: 180000 }, async (templateName) => {
  await patientPage.generateTemplate(templateName, `${templateName} Generated Successfully`);
});

Then('Validate {string} Section', { timeout: 180000 }, async (templateName) => {
    await patientPage.verifyTemplateSection(templateName);

});

When('Regenerate the {string} template', { timeout: 180000 }, async (templateName) => {
  await patientPage.regenerateTemplate(templateName, `${templateName} Regenerated Successfully`);
});


Then('Close Browser' , async function () {
	  await browser.close();
      console.log("Close the browser");

});