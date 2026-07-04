# Test info

- Name: English Transcript generated in Noki matches the original audio input
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_TranscriptVerifications\EnglishTranscriptVerificationUsingWhisper.spec.js:39:1

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0.95
Received:   0.9463908822287885
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_TranscriptVerifications\EnglishTranscriptVerificationUsingWhisper.spec.js:140:23
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_TranscriptVerifications\EnglishTranscriptVerificationUsingWhisper.spec.js:126:5
```

# Page snapshot

```yaml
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
  - button "Copy" [disabled]
  - button "Mail to me" [disabled]
  - button "Print" [disabled]
  - tablist "scrollable auto tabs example":
    - tab "CDSS"
    - tab "Transcript" [selected]
    - tab "SOAP Note"
  - button "View Consent"
  - button "Select Template"
  - button "Translate" [disabled]
  - button "Grid View" [disabled]
  - button "List View" [disabled]
  - tabpanel:
    - paragraph: Original Transcript
    - button "Show Cleaned Transcript"
    - text: Good morning, Mr. Smith. What brings you in today? Good morning doctor, I've been having some chest pain. I'm sorry to hear that. Can you describe the chest pain you're experiencing? It feels like a tightness or pressure in the middle of my chest. It sometimes spreads to my left arm and jaw. How long have you been experiencing this chest pain? It started about two weeks ago. It comes and goes, but it's been getting worse over the last few days. Thank you for sharing. Before we continue, I need to take a brief phone call. Please excuse me for just a moment. I will be back in 10 minutes. Thank you for waiting, Mr. Smith. Now let's continue. What were you doing when it first started? I was just walking up a flight of stairs. I had to stop and rest because the pain was so intense. Have you noticed anything that makes the pain better or worse? It seems to get worse with physical activity and sometimes when I'm stressed. Resting usually helps. Do you have any other medical conditions we should be aware of? Yes, I have high blood pressure and high cholesterol. I was also diagnosed with diabetes last year. What medications are you currently taking? I'm taking lisinopril for blood pressure, atorvastatin for cholesterol, and metformin for diabetes. Do you have any allergies to medications or anything else? I'm allergic to penicillin. I get a rash when I take it.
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
   40 |
   41 |     allure.suite('Transcript Verification Workflow Suite'); 
   42 |     allure.parentSuite('Noki Demo Functionality'); 
   43 |     allure.label('feature', 'Transcript Verification Workflow');
   44 |     allure.severity('critical'); 
   45 |     allure.owner('Snigdha');
   46 |
   47 |  //const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_encounter_1.49.wav');
   48 |   const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_encounter_2.10.wav');
   49 |  // const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_Pulmonary_3.23.wav');
   50 |  // const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_Cardiology_7.31.wav');
   51 |  //   const audioPath = path.resolve(os.homedir(), 'Downloads', 'English_oncology_11.40.wav');
   52 |  //   const audioPath = path.resolve(os.homedir(), 'Downloads', 'English-cardiology_15.4.wav');
   53 |
   54 |   //  Get audio duration BEFORE browser launch
   55 |   const durationMs = await getAudioDurationMs(audioPath);
   56 |   console.log("Audio Duration:", durationMs, "ms");
   57 |
   58 |   const whisperPromise = transcribeWithWhisper(audioPath);
   59 |
   60 |   const browser = await chromium.launch({
   61 |     headless: false,
   62 |     slowMo: 100,
   63 |     args: [
   64 |       '--use-fake-ui-for-media-stream',
   65 |       '--use-fake-device-for-media-stream',
   66 |       `--use-file-for-fake-audio-capture=${audioPath}`,
   67 |     ],
   68 |   });
   69 |
   70 |   const context = await browser.newContext({
   71 |     permissions: ['microphone'],
   72 |   });
   73 |
   74 |   const page = await context.newPage();
   75 |
   76 |   const loginPage = new LoginPage(page);
   77 |   const patientPage = new PatientPage(page);
   78 |
   79 |   // Navigate to the login page
   80 |
   81 |   await test.step('Navigating to login page', async () => {
   82 |
   83 |     await loginPage.goto('https://demo.noki.ai/login');
   84 |     await loginPage.login('snigdha.uppula@enliv.com', 'Nimmy@119');
   85 |     await expect(page).toHaveURL(/dashboard|home/);
   86 |   });
   87 |
   88 |   await test.step('Navigating to Patient page', async () => {
   89 |
   90 |   await patientPage.navigateToPatient();
   91 | });
   92 |
   93 | await test.step('Creating Patient', async () => {
   94 |
   95 |   await patientPage.enterPatientDetails('Snigdha', '09-20-2002');
   96 |     const successMessage = await patientPage.verifyPatientSuccessMessage();
   97 |     expect(successMessage).toBe('Patient Created Successfully');
   98 |   });
   99 |
  100 |     await test.step('Consent, Start Conversation And Stop Conversation', async () => {
  101 |
  102 |       await patientPage.checkConsentCheckbox();
  103 |       await patientPage.startConversation();
  104 |       console.log("Conversation started. Waiting for audio to complete...");
  105 |
  106 |       await page.waitForTimeout(durationMs);
  107 |      
  108 |       await patientPage.stopConversation();
  109 |     });
  110 |
  111 |     await test.step('SOAP Note Generation', async () => {
  112 |
  113 |     //  await test.step('Verify SOAP note generation process', async () => {
  114 |
  115 |       await patientPage.waitForCleaningUpText();
  116 |       await patientPage.waitForStep1Text();
  117 |       await patientPage.waitForGeneratingNoteText();
  118 |       await patientPage.waitForStep2Text();
  119 |       
  120 |       const successMessage = await patientPage.verifySOAPNoteSuccessMessage();
  121 |       expect(successMessage).toBe('SOAP Note Generated Successfully')
  122 |   
  123 |     await patientPage.validateSOAPNoteTabVisible();
  124 |     });
  125 |   
  126 |     await test.step('Transcript Verification', async () => {
  127 |
  128 |       await patientPage.goToTranscriptTab();
  129 |
  130 |     const originalTranscriptText = await patientPage.getCleanedOriginalTranscript();
  131 |     const target = normalize(originalTranscriptText);
  132 |     console.log("\n--- target Transcript (Noki) ---\n", target);
  133 |
  134 |     const whisperTranscriptText = await whisperPromise;
  135 |     const source = normalize(whisperTranscriptText);
  136 |     console.log("\n--- source Transcript (Whisper) ---\n", source);
  137 |
  138 |    const similarity = stringSimilarity.compareTwoStrings(source, target);
  139 |    console.log(`Similarity: ${(similarity * 100).toFixed(2)}%`);
> 140 |    expect(similarity).toBeGreaterThan(0.95);
      |                       ^ Error: expect(received).toBeGreaterThan(expected)
  141 |
  142 |    console.log(" Transcripts are sufficiently matching!");
  143 |
  144 |   });
  145 |   await browser.close();
  146 |
  147 | });
  148 |
```