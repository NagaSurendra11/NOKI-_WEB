# Test info

- Name: SOAP note generation and Content Validation
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_02_SOAPNoteGeneration\startConversationAndSOAPNoteGeneration.spec.js:16:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "SOAP Note Generated Successfully"
Received: "No valid JSON string found"
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_02_SOAPNoteGeneration\startConversationAndSOAPNoteGeneration.spec.js:85:30
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_02_SOAPNoteGeneration\startConversationAndSOAPNoteGeneration.spec.js:77:7
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_02_SOAPNoteGeneration\startConversationAndSOAPNoteGeneration.spec.js:67:5
```

# Page snapshot

```yaml
- alert:
  - img
  - text: No valid JSON string found
- button "close"
- progressbar "notification timer"
- button
- button
- paragraph: SOAP History
- text: <
- complementary:
  - navigation:
    - tabpanel:
      - list:
        - img "logo"
        - listitem:
          - button "Dashboard"
        - listitem:
          - button "Insights"
        - listitem:
          - button "Patients"
        - listitem:
          - button "Store"
        - listitem:
          - button "Templates":
            - img
        - listitem:
          - button "Settings"
      - list:
        - listitem:
          - img
        - listitem "Switch to dark mode":
          - button
        - listitem:
          - button "Sign Out"
- main:
  - navigation:
    - button "back"
    - text: Patient History | Snigdha
    - list:
      - textbox "Search Conversations"
      - listitem:
        - button "Help":
          - paragraph: Help
      - listitem:
        - button "Pro":
          - paragraph: Pro
      - img "Language Flag"
      - text: English (en-US)
      - combobox
      - listitem:
        - button "Reload"
        - button "Notification"
        - text: S
  - text: All Encounters
  - button
  - text: S
  - paragraph: Snigdha
  - button
  - button "Note":
    - paragraph: Note
  - button "Copy"
  - button "Mail to me"
  - button "Print"
  - text: SOAP Note
  - combobox [disabled]
  - text: English (en-US)
  - combobox [disabled]
  - button "Start Another Conversation":
    - img
    - text: Start Another Conversation
  - button "Finalize Encounter"
- iframe
```

# Test source

```ts
   1 | const { test, expect, chromium } = require('@playwright/test');
   2 | import { allure } from 'allure-playwright';
   3 | const path = require('path');
   4 | const os = require('os');
   5 | const fs = require('fs');
   6 | const mm = require('music-metadata');
   7 |
   8 | const { LoginPage } = require('../../pages/LoginPage');
   9 | const { PatientPage } = require('../../pages/PatientPage');
   10 |
   11 | async function getAudioDurationMs(filePath) {
   12 |   const metadata = await mm.parseFile(filePath);
   13 |   return metadata.format.duration * 1000; // convert seconds to milliseconds
   14 | }
   15 |
   16 | test('SOAP note generation and Content Validation', async () => {
   17 |   allure.suite('Patient Workflow Suite'); 
   18 |   allure.parentSuite('Noki Demo Functionality'); 
   19 |   allure.label('feature', 'Patient Workflow');
   20 |   allure.severity('critical'); 
   21 |   allure.owner('Snigdha');
   22 |
   23 |   const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_encounter_1.49.wav');
   24 |   const durationMs = await getAudioDurationMs(audioPath);
   25 |   console.log("Audio Duration:", durationMs, "ms");
   26 |
   27 |   const browser = await chromium.launch({
   28 |     headless: false,
   29 |     slowMo: 100,
   30 |     args: [
   31 |       '--use-fake-ui-for-media-stream',
   32 |       '--use-fake-device-for-media-stream',
   33 |       `--use-file-for-fake-audio-capture=${audioPath}`,
   34 |     ],
   35 |   });
   36 |
   37 |   const context = await browser.newContext({
   38 |     permissions: ['microphone'],
   39 |   });
   40 |
   41 |   const page = await context.newPage();
   42 |
   43 |   const loginPage = new LoginPage(page);
   44 |   const patientPage = new PatientPage(page);
   45 |
   46 |   // Navigate to the login page
   47 |
   48 |   await test.step('Navigating to login page', async () => {
   49 |
   50 |     await loginPage.goto('https://demo.noki.ai/login');
   51 |     await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
   52 |     await expect(page).toHaveURL(/dashboard|home/);
   53 |   });
   54 |
   55 |   await test.step('Navigating to Patient page', async () => {
   56 |
   57 |   await patientPage.navigateToPatient();
   58 | });
   59 |
   60 | await test.step('Creating Patient', async () => {
   61 |
   62 |   await patientPage.enterPatientDetails('Snigdha', '09-20-2002');
   63 |     const successMessage = await patientPage.verifyPatientSuccessMessage();
   64 |     expect(successMessage).toBe('Patient Created Successfully');
   65 |   });
   66 |
   67 |     await test.step('Consent and start Conversation', async () => {
   68 |
   69 |       await patientPage.consentCheckbox.check();
   70 |       await patientPage.startConversation();
   71 |       console.log("Conversation started. Waiting for audio to complete...");
   72 |   
   73 |       await page.waitForTimeout(durationMs);
   74 |      
   75 |       await patientPage.stopConversation;
   76 |       
   77 |       await test.step('Verify SOAP note generation process', async () => {
   78 |
   79 |       await patientPage.cleaningUpText.waitFor({ state: 'visible' });
   80 |       await patientPage.step1Text.waitFor({ state: 'visible' });
   81 |       await patientPage.generatingNoteText.waitFor({ state: 'visible' });
   82 |       await patientPage.step2Text.waitFor({ state: 'visible' });
   83 |   
   84 |       const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
>  85 |       expect(successMessage).toBe('SOAP Note Generated Successfully')
      |                              ^ Error: expect(received).toBe(expected) // Object.is equality
   86 |     
   87 | });
   88 |   
   89 |     await test.step('SOAP Note UI And Content Validation', async () => {
   90 |
   91 |       await patientPage.soapNoteTab.waitFor({ state: 'visible' });
   92 |       await expect(patientPage.soapNoteTab).toBeVisible();
   93 |   
   94 |     });
   95 |
   96 |       await test.step('Validating Patient Info Details', async () => {
   97 |       await expect(patientPage.patientName).toBeVisible();
   98 |       await expect(patientPage.ageInfo).toBeVisible();
   99 |       await expect(patientPage.gender).toBeVisible();
  100 |     });
  101 |
  102 |     await test.step('Validating SOAP Note Headers', async () => {
  103 |
  104 |       await expect(patientPage.subjective).toBeVisible();
  105 |       await patientPage.ccText.textContent();
  106 |       await patientPage.hpiText.textContent();
  107 |  
  108 |       await expect(patientPage.objective).toBeVisible();
  109 |       await expect(patientPage.assessment).toBeVisible();
  110 |       await expect(patientPage.plan).toBeVisible();
  111 |       await expect(patientPage.additionalInfo).toBeVisible();
  112 |     });
  113 |
  114 |     await test.step('Validating Footer Buttons', async () => {
  115 |
  116 |       await expect(patientPage.startAnotherConversationBtn).toBeVisible();
  117 |       await expect(patientPage.finalizeEncounterBtn).toBeVisible();
  118 |       await expect(patientPage.soapNoteFooterTab).toBeVisible();
  119 |       await expect(patientPage.languageInfo).toBeVisible();
  120 |       await expect(patientPage.generatedBy).toBeVisible();
  121 |     });
  122 |       console.log("All validations passed.");
  123 |     });
  124 |
  125 |
  126 |   await browser.close();
  127 | });
  128 |
```