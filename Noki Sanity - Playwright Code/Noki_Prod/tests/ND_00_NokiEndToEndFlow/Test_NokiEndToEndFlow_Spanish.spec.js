const { Given, Then, When, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { launchBrowserWithFakeAudio, transcribeWithWhisperSpanish, normalize } = require('../../utils/audioUtils');
const path = require('path');
const os = require('os');
const fs = require('fs');
const dayjs = require('dayjs');
const { exec } = require('child_process');
const stringSimilarity = require('string-similarity');
const { LoginPage } = require('../../pages/LoginPage');
const { PatientPage } = require('../../pages/PatientPage_Spanish');

let browser, context, page, durationMs;
let loginPage, patientPage;
let sources = [];
let combinedSource = '';
let target = '';
let originalEncounterName, archivedEncounterName;

setDefaultTimeout(600000); 

const testData = {
  audioFiles: [
    'Spanish_Encounter 1.1.wav',
    'Spanish_Encounter 1.2.wav',
    'Spanish_Encounter 1.3.wav',

    // 'Spanish_Encounter 2.1.wav',
    // 'Spanish_Encounter 2.2.wav',
    // 'Spanish_Encounter 2.3.wav',

    // 'HighFever_encounter 1.wav',
    // 'HighFever_En1-Conversation1.wav',
    // 'HighFever_En1-Conversation2.wav',

    // 'ChestPain_encounter 1.wav',
    // 'ChestPain_En1-Conversation1.wav',
    // 'ChestPain_En1-Conversation2.wav',

    // 'Abdominal_encounter 1.wav',
    // 'Abdominal_En1-Conversation1.wav',
    // 'Abdominal_En1-Conversation2.wav',


    // 'HeyNoki_Spanish.wav'

     // Day1
    'HeyNoki_AdditionalInfo.wav',

    // Day2
    // 'HeyNoki_Objective.wav',

    // Day3
    // 'HeyNoki_Subjective.wav',

    // Day4
    // 'HeyNoki_Subjective_1.wav',

    // Day5
    // 'HeyNoki_PatientInfo.wav'
  ],
  //   username: 'snigdha.uppula@enliv.com',
  // password: 'Nimmy@119',
 username: 'jaya.subhash@enliv.com',
  password: '!!Enliv123',
  lastname: 'Sario',
  dob: '15-03-2006',

  patientTranscript: 

  // "Cefalea crónica con posible radiculopatía cervical o neuropatía periférica.",
  // // Day1
  "episodios recurrentes de dolor de cabeza severo desde hace 1 año, a menudo acompañados de sensibilidad a la luz y náuseas.",
  // // Day2
  // "reportado síntomas neurológicos como debilidad en las extremidades, mareos y dificultad para concentrarse desde hace varias semanas.",
  // // Day3
  // "experimentado episodios de fiebre alta durante los últimos 5 días, acompañados de escalofríos, dolores corporales y debilidad general.",
  // // Day4
  // "presentado dolor en el pecho intermitente durante los últimos 6 meses, con episodios de dificultad para respirar y fatiga.",
  // // Day5
  // "experimentando dolor abdominal persistente durante las últimas 3 semanas, acompañado de pérdida de apetito y malestar digestivo.",

};

const selectedFolder = 'Day1';

async function launchWithAudio(index) {
    const audioFilePath = path.resolve(os.homedir(), 'Downloads', 'Spanish' ,selectedFolder, testData.audioFiles[index]);

  const { browser: b, context: c, durationMs: d } = await launchBrowserWithFakeAudio(audioFilePath);
  browser = b;
  context = c;
  durationMs = d;
  page = await context.newPage();
  loginPage = new LoginPage(page);
  patientPage = new PatientPage(page);

  try {
    // const audioFilePath = path.resolve(os.homedir(), 'Downloads', selectedFolder , testData.audioFiles[index]);
    const transcribedTextEn = await transcribeWithWhisperSpanish(audioFilePath,  'es');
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

Given('launch the browser with audio for the third conversation', async function () {
  await launchWithAudio(2);
});

Given('launch the browser with audio for the Hey Noki Audio', async function () {
  await launchWithAudio(3);
});

Given('login to the application', async function () {
  await loginPage.goto('https://app.noki.ai/login');
  // await loginPage.goto('https://demo.noki.ai/login');

});

Then('Enter valid login credentials', async function () {
  await loginPage.login(testData.username, testData.password);
  await expect(page).toHaveURL(/dashboard|home/);
});


Then('Change Language From Spanish To English', async function () {
  await patientPage.navigateToChangeSpainshLanguage();
});

Then('Navigate to the Change Language', async function () {
  await patientPage.navigateToChangeLanguage();
});


Then('Navigate to the Patient page', async function () {
  await patientPage.navigateToPatient();
});

Then('Create a new patient', async function () {
  await patientPage.enterPatientDetails(testData.lastname, testData.dob);
});

Then('Verify patient creation success message', async function () {
  const successMessage = await patientPage.verifyPatientSuccessMessage();
  expect(successMessage).toBe('Paciente creado exitosamente');
});

Then('Check the consent checkbox', async function () {
  await patientPage.checkConsentCheckbox();
});

Then('Start the first conversation and wait for audio to complete', async function () {
  await patientPage.startConversation();
  console.log("Conversation started. Waiting for audio to complete...");
  await page.waitForTimeout(durationMs); 
  });

  Then('Stop the  conversation', async function () {
    await patientPage.stopConversation('no');
  
});

Then('Verify SOAP note generated steps', async function () {
  await patientPage.waitForCleaningUpText();
  await patientPage.waitForStep1Text();
  await patientPage.waitForGeneratingNoteText();
  await patientPage.waitForStep2Text();
});

  Then('Verify SOAP note generated successfully', async function () {
// const successMessage = await patientPage.getTostMessage();
// expect(successMessage).toContain('SOAP Note Generated Successfully');

 const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  expect(successMessage).toBe('SOAP Note Generado con éxito');
await patientPage.validateSOAPNoteTabVisible();


});

Then('Validate SOAP note Section Lables', async function () {
  await patientPage.clickOnSOAPNoteTab();
  await patientPage.validatePatientInfo();
  await patientPage.validateSOAPNoteHeaders();
  await patientPage.validateFooterButtons();
});

Then('Start the second conversation and wait for audio to complete',async function () {
  await patientPage.startAnotherConversation();
  await page.waitForTimeout(durationMs);
});

Then('Start the third conversation and wait for audio to complete', async function () {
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

Then('Verify SOAP Note Content In Social History Under Subjective Section', async function () {
  await patientPage.verifyContentInSocialHistory(sources[2]);
});

Then('Verify SOAP Note Content In Vitals Under Objective Section', async function () {
  await patientPage.verifyContentInVitals(sources[3]);
});

Then('Open the existing patient',async function () {
  await patientPage.openNewPatient();
});

Then('Open the patient',async function () {
  await patientPage.openPatient();
});
Then('Verify multiple conversations in the Transcript tab', async function () {
  const { count, texts } = await patientPage.verifyMultipleConversationsInTranscript();
  expect(count).toBe(2);
  expect(texts).toContain('Conversation 3');
  expect(texts).toContain('Conversation 2');
});


Then('Verify multiple conversations in the Encounter',async function () {
  const count = await patientPage.verifyMultipleConversationsInEncounter();
  expect(count).toBe(3);
});

Then('Extract Original  transcript',  async function () {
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

Then('Validate CDSS, Transcript, and SOAP sections', async () => {
  await patientPage.verifySectionsVisible();
});

When('Generate the {string} Template', async (templateName) => {
  await patientPage.generateTemplate(templateName, `${templateName} Generado con éxito`);
});

Then('Validate {string} Tab', async (templateName) => {
    await patientPage.verifyTemplateSection(templateName);

});

Then('Validate {string} Labels', async (templateName) => {
    await patientPage.verifyTabLabels(templateName);

});

Then('Regenerate the {string} template', async (templateName) => {
  await patientPage.regenerateTemplate(templateName, `${templateName} Regenerado con éxito`);
});

When('Hey Noki Manual Input {string} and Validate Success Message', async (text) => {
  await patientPage.manualInput(text);
  const successMessage = await patientPage.getTostMessage();
  expect(successMessage).toContain('Nota SOAP Actualizado con éxito');

  const expectedMatch = text.match(/add (.*)/i); 
  const extractedContent = expectedMatch ? expectedMatch[1].trim() : '';

  global.expectedContent = [extractedContent]; 
});


Then('Validate {string} for newly added content', async (templateName) => {
  await patientPage.verifyNewlyContent(global.expectedContent, templateName);
});

When('Hey Noki Audio Voice Input and Validate Success Message', async () => {
 
    await patientPage.audioVoiceInput();
      await page.waitForTimeout(durationMs); 
  await patientPage.clickOnSendBtn();
 const successMessage = await patientPage.getTostMessage();
expect(successMessage).toContain('Nota SOAP Actualizado con éxito');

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




When('Open the encounter menu', async () => {
  await patientPage.openEncounterMenu();
});

Then('Get the encounter name', async () => {
  originalEncounterName = await patientPage.getEncounterName();
  console.log('Encounter Name:', originalEncounterName);
});

Then('Archive the encounter', async () => {
  await patientPage.archiveEncounter();
});

Then('Navigate to archived encounters', async () => {
  await patientPage.navigateToArchivedEncounters();
});

Then('Archived encounter name should match the original', async () => {
  archivedEncounterName = await patientPage.getArchivedEncounterName();
  console.log('Archived Encounter Name:', archivedEncounterName);
  expect(originalEncounterName).toBe(archivedEncounterName);
});

When('Restore the encounter', async () => {
  await patientPage.restoreEncounter();
});

Then('Validate the Restored Encounter', async () => {
  await patientPage.verifyRestoredEncounterVisible();
});

Then('Verify Encounter Finalized With Grey Out', async () => {
  await patientPage.finalizeEncounter();
  
  const successMessage = await patientPage.verifyFinalizeSuccessMessage();
  expect(successMessage).toBe('Encuentro finalizado con éxito');

  await patientPage.verifyFinalizeEncounter();
});

When('Edit patient transcript', async function () {
  await patientPage.editPatientTranscript('Datos de la transcripción actualizados con éxito', testData.patientTranscript);
});

When('Edit doctor transcript', async function () {
  await patientPage.editDoctorTranscript('Datos de la transcripción actualizados con éxito', testData.doctorTranscript);
});

Then('Regenerate the SOAP note',  async function () {
  await patientPage.regenerateSOAPNote('Nota SOAP Regenerado con éxito');
});

Then('Verify {string} section',  async function (sectionName) {
  await patientPage.verifyNewSOAPNoteContent(sectionName, testData.patientTranscript);
});



Then('Verify objective section',  async function () {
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
  await patientPage.selectTranslation(language, `Traducir Nota SOAP a ${language} Generado con éxito`);
      }); 

      Then('Validate Translated {string} SOAP Note Headers', async function (language) {
  await patientPage.validateTranslatedSOAPNoteHeaders(language);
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
   filePath = path.join(dirPath, `CopySOAP_${dateStr}.txt`);

  fs.writeFileSync(filePath, copiedSOAP, 'utf-8');

  exec(`notepad "${filePath}"`);
});

Then('Content in the file from folder {string} should match the copied SOAP', function (folderName) {
  // const filePath = path.join(
  //   'C:', 'Users', 'Snigdha.Uppula', 'Documents', 'Noki', 'SOAP Note', folderName, 'CopySOAP', 'CopySOAP.txt'
  // );

  const content = fs.readFileSync(filePath, 'utf-8');

  if (content.trim() !== copiedSOAP.trim()) {
    throw new Error('Mismatch: File content does not match copied SOAP');
  }

  console.log('File content matches copied SOAP');
});

Then('Email SOAP Note',  async function () {
  await patientPage.emailSOAPNote('Correo electrónico enviado con éxito');
});

Then('Validate SOAP Note in Email',  async function () {
  await patientPage.verifyEmailSOAPNote();
});

When('SOAP Note through Hey Noki Manual Input {string} and Validate Success Message', async (text) => {
  await patientPage.manualInput(text);
   const successMessage = await patientPage.getTostMessage();
  expect(successMessage).toContain('Nota SOAP Actualizado con éxito');

  global.expectedContent = [text]; 
});


Then('Verify {string} section {string}', async function (sectionName, subSectionName) {
  await patientPage.verifySOAPNoteContent(sectionName, subSectionName, global.expectedContent);
});

Then('Close Browser' , async function () {
    await browser.close();
      console.log("Close the browser");

});