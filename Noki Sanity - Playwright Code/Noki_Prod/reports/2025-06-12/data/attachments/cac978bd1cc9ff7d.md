# Test info

- Name: Existing Patient SOAP note generation and Content Validation
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\GenerateSOAPNote_ExistingPatient.spec.js:8:1

# Error details

```
Error: Timed out 5000ms waiting for expect(locator).toBeVisible()

Locator: locator('//div[contains(text(),\'Subjective\')]')
Expected: visible
Received: <element(s) not found>
Call log:
  - expect.toBeVisible with timeout 5000ms
  - waiting for locator('//div[contains(text(),\'Subjective\')]')

    at body (C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:259:37)
    at body (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-js-commons\src\facade.ts:113:48)
    at call (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:13:56)
    at tryCatch (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at Generator._invoke (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at Generator.next (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at asyncGeneratorStep (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at _next (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1
    at C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1
    at call (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:13:23)
    at tryCatch (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at Generator._invoke (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at Generator.next (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at asyncGeneratorStep (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at _next (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1
    at AllurePlaywrightTestRuntime.apply (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:2:1)
    at AllurePlaywrightTestRuntime.step (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\runtime.ts:14:4)
    at callRuntimeMethod (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-js-commons\src\facade.ts:21:27)
    at Object.step (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-js-commons\src\facade.ts:113:10)
    at Object.step (C:\Users\Snigdha.Uppula\Noki_Demo\node_modules\allure-playwright\src\legacy.ts:147:48)
    at PatientPage.validateSOAPNoteHeaders (C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:258:18)
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\GenerateSOAPNote_ExistingPatient.spec.js:59:23
    at C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\GenerateSOAPNote_ExistingPatient.spec.js:47:5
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
  - button "Copy"
  - button "Mail to me"
  - button "Print"
  - tablist "scrollable auto tabs example":
    - tab "CDSS"
    - tab "Transcript"
    - tab "SOAP Note" [selected]
  - button "View Consent"
  - button "Select Template"
  - button "Translate"
  - button "Grid View"
  - button "List View"
  - tabpanel:
    - text: Patient Information
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem: "Name : Snigdha"
      - listitem: "Age : 22 Years 7 Months 19 Days"
      - listitem: "Gender : Female"
      - listitem: "Encounter Date : 05/06/2025"
      - listitem: + Add Patient Information
    - text: SOAP Note Details
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem: "Clinical Impression : Patient Snigdha, a 22-year-old female, presents with anxiety regarding ongoing medical investigations for an unspecified condition. Initial blood tests reveal discrepancies, and a coronary computed tomography angiogram (CCTA) is pending. The patient has now admitted to smoking and alcohol consumption, with her spouse, Regina, indicating these habits are more significant and habitual than initially disclosed by the patient. Key concerns include managing the patient's situational anxiety, addressing nicotine dependence and at-risk alcohol use, and awaiting further diagnostic results to clarify the underlying health issues, which are potentially cardiovascular given the CCTA."
      - listitem:
        - text: "Subjective :"
        - list:
          - listitem:
            - text: "Chief Complaints (CC) :"
            - list:
              - listitem: Patient expressed anxiety about her test results.
              - listitem: + Add Chief Complaints (CC)
          - listitem:
            - text: "History of Present Illness (HPI) :"
            - list:
              - listitem: The patient is following up on medical tests. Most results have been received, but some are pending, specifically the coronary computed tomography angiogram (CCTA) and a few blood markers. The blood results that have been received indicate some discrepancies. The patient admitted to initially not being entirely truthful about her social history. She confessed to smoking occasionally and drinking socially. Her spouse, Regina, added that the patient's smoking is not occasional, occurs for longer times when under stress, and that the patient is very habituated to drinking and smoking. The pending CCTA and blood markers require careful analysis and might take another week or so to be finalized.
              - listitem: + Add History of Present Illness (HPI)
          - listitem: "Past Medical History (PMH) : no data added"
          - listitem:
            - text: "Social History :"
            - list:
              - listitem: Patient initially underreported substance use due to embarrassment.
              - listitem: Currently admits to smoking 'occasionally' and drinking 'socially'.
              - listitem: Spouse (Regina) reports patient smokes more frequently, especially for longer durations when under stress, and is 'very habituated to drink and smoke'.
              - listitem: + Add Social History
          - listitem: "Family History : no data added"
          - listitem:
            - text: "Review of Systems (ROS) :"
            - list:
              - listitem: "Constitutional: Patient states she has 'been all right'."
              - listitem: "Psychological: Patient reports being 'a bit anxious about my test results'."
              - listitem: + Add Review of Systems (ROS)
          - listitem: + Add Subjective
      - listitem:
        - text: "Objective :"
        - list:
          - listitem: "Vital Signs : no data added"
          - listitem: "General Appearance : no data added"
          - listitem: "Physical Examination : no data added"
          - listitem:
            - text: "Diagnostic Tests :"
            - list:
              - listitem: Most test results have been received.
              - listitem: Coronary Computed Tomography Angiogram (CCTA) is pending.
              - listitem: A few blood markers are pending.
              - listitem: Received blood results indicate 'some discrepancies' in blood markers.
              - listitem: + Add Diagnostic Tests
          - listitem: + Add Objective
      - listitem:
        - text: "Assessment :"
        - list:
          - listitem:
            - text: "Diagnoses :"
            - list:
              - listitem:
                - text: "Primary Diagnosis: no data added Secondary Diagnosis:"
                - list:
                  - listitem: "Diagnosis: Nicotine Dependence Justification: Patient's admission to smoking, with spouse's report of it being habitual, for longer times, and increased under stress."
                  - listitem: "Diagnosis: At-risk Alcohol Use Justification: Patient's admission to social drinking, with spouse's report of patient being 'very habituated to drink,' indicating a pattern that may pose health risks."
                  - listitem: + Add Secondary Diagnosis
                - text: "Provisional Diagnosis:"
                - list:
                  - listitem: "Diagnosis: Situational Anxiety Justification: Patient explicitly stated 'I am a bit anxious about my test results' concerning the ongoing medical evaluation and pending results."
                  - listitem: + Add Provisional Diagnosis
                - text: "Differential Diagnosis:"
                - list:
                  - listitem: "Diagnosis: Coronary Artery Disease Justification: A CCTA has been ordered, which is a primary imaging modality for assessing coronary arteries. Smoking is a significant risk factor for CAD."
                  - listitem: "Diagnosis: Dyslipidemia Justification: Patient's lifestyle factors (smoking, alcohol use) are risk factors for dyslipidemia. The 'discrepancies in blood markers' could include abnormal lipid levels."
                  - listitem: + Add Differential Diagnosis
                - text: "Deferred Diagnosis:"
                - list:
                  - listitem: "Diagnosis: Definitive diagnosis for the underlying condition indicated by blood marker discrepancies and requiring CCTA Justification: Full diagnostic picture is pending the results of the CCTA and the remaining blood markers."
                  - listitem: + Add Deferred Diagnosis
              - listitem: + Add Diagnoses
          - listitem: + Add Assessment
      - listitem:
        - text: "Plan :"
        - list:
          - listitem:
            - text: "Treatment Plan :"
            - list:
              - listitem: Collaborate with the patient to address smoking and drinking habits.
              - listitem: Await the results of the pending CCTA and remaining blood markers.
              - listitem: Once all results are available, discuss them in detail with the patient.
              - listitem: Formulate subsequent steps for management based on the complete test results.
              - listitem: + Add Treatment Plan
          - listitem:
            - text: "Patient Education :"
            - list:
              - listitem: Emphasized the critical importance of providing accurate medical and social history for optimal care.
              - listitem: Educated the patient on the significant impact smoking and drinking can have on overall health and their potential contribution to various symptoms.
              - listitem: Advised the patient to continue taking care of herself.
              - listitem: + Add Patient Education
          - listitem:
            - text: "Follow-Up :"
            - list:
              - listitem: "Title: Follow-up for Test Results Discussion Description: The doctor will contact the patient once all test results, including the CCTA and pending blood markers, are available. A discussion will then be scheduled to review these results in detail and outline the next steps in her care. Duration: Approximately 7 days"
          - listitem: + Add Plan
      - listitem:
        - text: "Additional Information :"
        - list:
          - listitem: "Medications : no data added"
          - listitem: "Allergies : no data added"
          - listitem: "Immunizations : no data added"
          - listitem:
            - text: "Referral :"
            - list
          - listitem: + Add Additional Information
      - listitem: + Add SOAP Note Details
    - textbox "Click on the mic and start speaking..."
    - text: This Note is Generated by Noki AI
  - text: Noki might make errors — please check the information before using it. SOAP Note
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
  159 |   await allure.step('Click Proceed', async () => {
  160 |     await this.proceedBtn.click();
  161 |   });
  162 |   }  
  163 |
  164 |   async checkConsentCheckbox() {
  165 |     await allure.step('Check Consent Checkbox', async () => {
  166 |       await this.consentCheckbox.check();
  167 |     });
  168 |   }
  169 |   
  170 |   
  171 |   async startConversation() {
  172 |     await allure.step('Click Start Conversation', async () => {
  173 |         await this.startConversationButton.click();
  174 |     });
  175 |   }
  176 |
  177 |   async resumeConversation() {
  178 |     await allure.step('Click Resume Conversation', async () => {
  179 |
  180 |       await this.resumeConversationButton.click();
  181 |
  182 |       if(await this.popup.isVisible()){
  183 |         await this.yesBtn.click();
  184 |     }else{
  185 |       console.log("Popup not visible");
  186 |     }
  187 |     });
  188 |   }
  189 |
  190 |   async stopConversation(choice) {
  191 |     await allure.step('Click Stop Conversation', async () => {
  192 |         await this.stopButton.click();
  193 |
  194 |           if (await this.popup.isVisible()) {
  195 |             if (choice === 'yes') {
  196 |               await this.yesBtn.click();
  197 |               console.log("Clicked YES on popup");
  198 |             } else if (choice === 'no') {
  199 |               await this.noBtn.click();
  200 |               console.log("Clicked NO on popup");
  201 |             } 
  202 |           } else {
  203 |             console.log("Popup not visible");
  204 |           }
  205 |         
  206 |     });
  207 |   }
  208 |
  209 |   async waitForCleaningUpText() {
  210 |     await allure.step('Wait for Cleaning up message', async () => {
  211 |       await this.cleaningUpText.waitFor({ state: 'visible' });
  212 |     });
  213 |   }
  214 |
  215 |   async waitForStep1Text() {
  216 |     await allure.step('Wait for Step 1 messaget', async () => {
  217 |       await this.step1Text.waitFor({ state: 'visible' });
  218 |     });
  219 |   }
  220 |
  221 |   async waitForGeneratingNoteText() {
  222 |     await allure.step('Wait for Generating SOAP note message', async () => {
  223 |       await this.generatingNoteText.waitFor({ state: 'visible' });
  224 |     });
  225 |   }
  226 |
  227 |   async waitForStep2Text() {
  228 |     await allure.step('Wait for Step 2 message', async () => {
  229 |       await this.step2Text.waitFor({ state: 'visible' });
  230 |     });
  231 |   }
  232 |
  233 |
  234 |   async verifySOAPNoteSuccessMessage() {
  235 |     return await allure.step('Verify SOAP Note Generation Success Message', async () => {
  236 |
  237 |       const alertText = await this.successAlert.textContent();
  238 |       return alertText.trim();
  239 |     });
  240 |   }
  241 |
  242 |   async validateSOAPNoteTabVisible() {
  243 |     await allure.step('SOAP Note UI And Content Validation', async () => {
  244 |       await this.soapNoteTab.waitFor({ state: 'visible' });
  245 |       await expect(this.soapNoteTab).toBeVisible();
  246 |     });
  247 |   }
  248 |
  249 |   async validatePatientInfo() {
  250 |     await allure.step('Verify Patient Info Details', async () => {
  251 |       await expect(this.patientName).toBeVisible();
  252 |       await expect(this.ageInfo).toBeVisible();
  253 |       await expect(this.gender).toBeVisible();
  254 |     });
  255 |   }
  256 |
  257 |   async validateSOAPNoteHeaders() {
  258 |     await allure.step('Verify SOAP Note Headers', async () => {
> 259 |       await expect(this.subjective).toBeVisible();
      |                                     ^ Error: Timed out 5000ms waiting for expect(locator).toBeVisible()
  260 |       await this.ccText.textContent();
  261 |       await this.hpiText.textContent();
  262 |       await expect(this.objective).toBeVisible();
  263 |       await expect(this.assessment).toBeVisible();
  264 |       await expect(this.plan).toBeVisible();
  265 |       await expect(this.additionalInfo).toBeVisible();
  266 |     });
  267 |   }
  268 |
  269 |   async validateFooterButtons() {
  270 |     await allure.step('Verify Footer Buttons and labels', async () => {
  271 |       await expect(this.startAnotherConversationBtn).toBeVisible();
  272 |       await expect(this.finalizeEncounterBtn).toBeVisible();
  273 |       await expect(this.soapNoteFooterTab).toBeVisible();
  274 |       await expect(this.languageInfo).toBeVisible();
  275 |       await expect(this.generatedBy).toBeVisible();
  276 |     });
  277 |   }
  278 |
  279 |   async finalizeEncounter() {
  280 |     await allure.step('Click Finalize Encounter', async () => {
  281 |     await this.finalizeEncounterBtn.click();
  282 |     await expect(this.finalizeConfirmationText).toBeVisible();
  283 |   });
  284 |     await allure.step('Confirm Finalize action', async () => {
  285 |     await this.click("//button[text()='Ok']");
  286 |     await this.successAlert.waitFor({ state: 'visible' });
  287 |
  288 |     });
  289 |   }
  290 |
  291 |   async verifyFinalizeSuccessMessage() {
  292 |
  293 |     await allure.step('Verify Finalize Encounter Success Message', async () => {
  294 |
  295 |      const alertText = await this.successAlert.textContent();
  296 |      return alertText.trim();
  297 |    });
  298 |
  299 |  }
  300 |
  301 |  async verifyFinalizeEncounter() {
  302 |   await allure.step('Verify Finalize button is hidden', async () => {
  303 |     await expect(this.startAnotherConversationBtn).toBeHidden();
  304 |
  305 |   });
  306 | }
  307 |  
  308 |   async goToTranscriptTab() {
  309 |     await allure.step('Open Transcript tab', async () => {
  310 |       await this.transcriptTabButton.click();
  311 |
  312 |     });
  313 |   }
  314 |
  315 |   async showOriginalTranscript() {
  316 |     await allure.step('Click Show Original Transcript', async () => {
  317 |       await this.showOriginalTranscriptButton.click();
  318 |     });
  319 |   }
  320 |
  321 |
  322 |   async getOriginalTranscript() {
  323 |    //return await allure.step('Get Original Transcript', async () => {
  324 |       await this.originalTranscriptContainer.evaluate((node) => {
  325 |         const avatarDivs = node.querySelectorAll('div.MuiAvatar-root');
  326 |         avatarDivs.forEach(div => div.remove());
  327 |       });
  328 |       return await this.originalTranscriptContainer.innerText();
  329 |   //  });
  330 |   }
  331 |
  332 |   async openExistingPatient() {
  333 |     await allure.step('Click on Dashboard', async () => {
  334 |       await this.navigateDashboard.click();
  335 |     });
  336 |   
  337 |     await allure.step('Open existing encounter from Notes widget', async () => {
  338 |       await this.nonDraftNoteCard.click();
  339 |     });
  340 |   
  341 |     await allure.step('Wait for CDSS tab to appear', async () => {
  342 |       await this.page.waitForSelector("//button[contains(text(),'CDSS')]");
  343 |     });
  344 |   }
  345 |
  346 |   async openExistingDraftPatient() {
  347 |     await allure.step('Click on Dashboard', async () => {
  348 |       await this.navigateDashboard.click();
  349 |     });
  350 |   
  351 |     await allure.step('Open existing draft encounter from Notes widget', async () => {
  352 |
  353 |       const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'])[1]");          
  354 |           await scrollableDiv.evaluate((element) => {
  355 |               element.scrollTop = element.scrollHeight;
  356 |           });
  357 |           await this.DraftNoteCard.click();
  358 |   
  359 |   });
```