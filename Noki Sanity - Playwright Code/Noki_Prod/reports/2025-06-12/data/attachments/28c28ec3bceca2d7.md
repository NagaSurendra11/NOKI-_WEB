# Test info

- Name: Generating And Regenerating Quick Templates For SOAP Note
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_04_QuickTemplates\GeneratingQuickAddTemplates.spec.js:9:1

# Error details

```
Error: Timed out 5000ms waiting for expect(locator).toHaveText(expected)

Locator: locator('//div[@role=\'alert\']')
Expected string: "Referra Letter Generated Successfully"
Received string: "Referral Letter Generated Successfully"
Call log:
  - expect.toHaveText with timeout 5000ms
  - waiting for locator('//div[@role=\'alert\']')
    8 × locator resolved to <div role="alert" class="Toastify__toast-body">…</div>
      - unexpected value "Referral Letter Generated Successfully"

    at body (C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:277:65)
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
    at C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:276:20
```

# Page snapshot

```yaml
- img
- text: Referral Letter Generated Successfully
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
        - text: noki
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
            - text: Templates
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
    - tab "Transcript"
    - tab "SOAP Note"
    - tab "ICD & CPT codes"
    - tab "Care Plan with Explanation"
    - tab "Feedback on Doctor Performance"
    - tab "Referral Letter" [selected]
  - button "View Consent"
  - button "Select Template" [disabled]
  - button "Translate" [disabled]
  - button "Grid View" [disabled]
  - button "List View" [disabled]
  - tabpanel:
    - button "Copy"
    - button "Edit"
    - button "Mail to me"
    - button "Print"
    - paragraph:
      - paragraph:
        - strong: "Date:"
        - text: 05/07/2025
      - paragraph:
        - strong: "From:"
        - text: snigdha Uppula CARDIOLOGY
      - paragraph:
        - strong: "To:"
      - paragraph:
        - strong: "Patient Details:"
        - text: "Name: Snigdha Date of Birth: 09/19/2002 Gender: Female"
      - paragraph:
        - strong: Dear Doctor,
        - text: I am referring Ms. Snigdha to you for further evaluation of her chest pain. She has been experiencing tightness or pressure in the middle of her chest that sometimes spreads to her left arm and jaw. The pain started about two weeks ago and has progressively worsened. It is exacerbated by physical activity and stress and relieved by rest. She first noticed it while walking up a flight of stairs. She has a medical history significant for hypertension, high cholesterol, and diabetes. She is currently taking lisinopril, atorvastatin, and metformin. She is allergic to penicillin.
      - paragraph:
        - strong: Clinical Summary
        - text: Ms. Snigdha is a 22-year-old female who presents with a two-week history of progressively worsening chest pain. The pain is characteristic of angina pectoris and is exacerbated by exertion and relieved by rest. She also reports associated pain in her left arm and jaw. Her cardiac risk factors, including hypertension, hypercholesterolemia, and diabetes, increase the likelihood of coronary artery disease.
      - paragraph: "**Thank you for your attention to this referral. ** **Please do not hesitate to contact me if you require any further information or have any questions regarding Snigdha's case. ** **Sincerely, ** snigdha Uppula"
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
  177 |   async validateFooterButtons() {
  178 |     await allure.step('Validating Footer Buttons', async () => {
  179 |       await expect(this.startAnotherConversationBtn).toBeVisible();
  180 |       await expect(this.finalizeEncounterBtn).toBeVisible();
  181 |       await expect(this.soapNoteFooterTab).toBeVisible();
  182 |       await expect(this.languageInfo).toBeVisible();
  183 |       await expect(this.generatedBy).toBeVisible();
  184 |     });
  185 |   }
  186 |
  187 |   async finalizeEncounter() {
  188 |     await allure.step('Finalize encounter', async () => {
  189 |       await this.finalizeEncounterButton.click();
  190 |
  191 |     });
  192 |   }
  193 |
  194 |   async goToTranscriptTab() {
  195 |     await allure.step('Go to Transcript tab', async () => {
  196 |       await this.transcriptTabButton.click();
  197 |
  198 |     });
  199 |   }
  200 |
  201 |   async showOriginalTranscript() {
  202 |     await allure.step('Show original transcript', async () => {
  203 |       await this.showOriginalTranscriptButton.click();
  204 |     });
  205 |   }
  206 |
  207 |   
  208 |
  209 |   async verifyFinalizeEncounter() {
  210 |     await allure.step('Verify finalize encounter button is hidden', async () => {
  211 |       await expect(this.page.locator(this.finalizeEncounterButton)).toBeHidden();
  212 |     });
  213 |   }
  214 |
  215 |   async getOriginalTranscript() {
  216 |    //return await allure.step('Get Original Transcript', async () => {
  217 |       await this.originalTranscriptContainer.evaluate((node) => {
  218 |         const avatarDivs = node.querySelectorAll('div.MuiAvatar-root');
  219 |         avatarDivs.forEach(div => div.remove());
  220 |       });
  221 |       return await this.originalTranscriptContainer.innerText();
  222 |   //  });
  223 |   }
  224 |
  225 |   async openFirstNonDraftPatient() {
  226 |     await allure.step('Click on Dashboard', async () => {
  227 |       await this.page.click("//span[text()='Dashboard']");
  228 |     });
  229 |   
  230 |     await allure.step('Open any non-draft patient', async () => {
  231 |       await this.page.click("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[4]");
  232 |     });
  233 |   
  234 |     await allure.step('Wait for CDSS section to appear', async () => {
  235 |       await this.page.waitForSelector("//button[contains(text(),'CDSS')]");
  236 |     });
  237 |   }
  238 |   
  239 |   async verifySectionsVisible() {
  240 |     await allure.step('Verify CDSS section is visible', async () => {
  241 |       expect(await this.page.isVisible("//button[contains(text(),'CDSS')]")).toBe(true);
  242 |     });
  243 |   
  244 |     await allure.step('Verify Transcript section is visible', async () => {
  245 |       expect(await this.page.isVisible("//button[contains(text(),'Transcript')]")).toBe(true);
  246 |     });
  247 |   
  248 |     await allure.step('Verify SOAP Note section is visible', async () => {
  249 |       expect(await this.page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(true);
  250 |     });
  251 |   }
  252 |   // generate template
  253 |   async generateTemplate(templateName, successMessage) {
  254 |     await allure.step('Click Select Template button', async () => {
  255 |       await this.page.click("//button[text()='Select Template']");
  256 |     });
  257 |   
  258 |     await allure.step(`Select the template: ${templateName}`, async () => {
  259 |
  260 |       await allure.step('Wait for the template to be visible', async () => {
  261 |         await this.page.waitForSelector(`//span[contains(text(),'${templateName}')]`, { state: 'visible' });
  262 |       });
  263 |     
  264 |       await allure.step('Click on the template name', async () => {
  265 |         await this.page.click(`//span[contains(text(),'${templateName}')]`);
  266 |       });
  267 |     
  268 |       await allure.step('Wait for generation step UI to appear', async () => {
  269 |         await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
  270 |       });
  271 |     
  272 |       await allure.step('Wait for success alert to be visible', async () => {
  273 |         await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  274 |       });
  275 |     
  276 |       await allure.step('Verify success message for template generation', async () => {
> 277 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
      |                                                                 ^ Error: Timed out 5000ms waiting for expect(locator).toHaveText(expected)
  278 |       });
  279 |     
  280 |       await allure.step('Wait and confirm template appears on screen', async () => {
  281 |         await this.page.waitForTimeout(10000);
  282 |         await this.page.waitForSelector(`//div[contains(text(),'${templateName}')]`);
  283 |         expect(await this.page.isVisible(`//div[contains(text(),'${templateName}')]`)).toBe(true);
  284 |       });
  285 |     
  286 |     });
  287 |     
  288 |   }
  289 |   
  290 |    // Regenerate template
  291 |    async regenerateTemplate(templateName, successMessage) {
  292 |     await allure.step(`Regenerate the template: ${templateName}`, async () => {
  293 |   
  294 |       await allure.step('Click on the generated template', async () => {
  295 |         await this.page.click(`//div[contains(text(),'${templateName}')]`);
  296 |       });
  297 |   
  298 |       await allure.step('Click on the regenerate icon', async () => {
  299 |         await this.page.click("//div[@class='d-flex align-items-center gap-2']//div//*[name()='svg']");
  300 |       });
  301 |   
  302 |       await allure.step('Click on Yes to confirm regeneration', async () => {
  303 |         await this.page.click("//button[text()='Yes']");
  304 |       });
  305 |   
  306 |       await allure.step('Wait for regeneration steps to complete', async () => {
  307 |         await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
  308 |         await this.page.waitForTimeout(5000);
  309 |       });
  310 |
  311 |       await allure.step('Wait for success alert to be visible', async () => {
  312 |         await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  313 |       });
  314 |   
  315 |       await allure.step('Verify success message after regeneration', async () => {
  316 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
  317 |
  318 |       });
  319 |   
  320 |     });
  321 |   }  
  322 |   
  323 |
  324 | }
  325 |
  326 | module.exports = { PatientPage };
  327 |
```