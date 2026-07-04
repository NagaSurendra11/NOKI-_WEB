# Test info

- Name: Generating And Regenerating Quick Templates For SOAP Note
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_04_QuickTemplates\GeneratingQuickAddTemplates.spec.js:9:1

# Error details

```
Error: Timed out 5000ms waiting for expect(locator).toHaveText(expected)

Locator: locator('//div[@role=\'alert\']')
Expected string: "Care Plan with Explanation Regenerated Successfully"
Received: <element(s) not found>
Call log:
  - expect.toHaveText with timeout 5000ms
  - waiting for locator('//div[@role=\'alert\']')
    6 × locator resolved to <div role="alert" class="Toastify__toast-body">…</div>
      - unexpected value "ICD & CPT codes Regenerated Successfully"

    at body (C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:312:65)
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
    at C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:311:20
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
  - button "Copy"
  - button "Mail to me"
  - button "Print"
  - tablist "scrollable auto tabs example":
    - tab "CDSS"
    - tab "Transcript"
    - tab "SOAP Note"
    - tab "Care Plan with Explanation" [selected]
    - tab "Feedback on Doctor Performance"
    - tab "Referral Letter"
    - tab "ICD & CPT codes"
  - button "View Consent"
  - button "Select Template" [disabled]
  - button "Translate" [disabled]
  - button "Grid View"
  - button "List View"
  - tabpanel:
    - text: Care Plan
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem: "Lifestyle Recommendations : no data added"
      - listitem: "Lab Tests : no data added"
      - listitem:
        - text: "Medications :"
        - list:
          - listitem: "Name: Lisinopril Dosage: no data added Route: no data added Frequency: no data added Purpose: no data added Special Instructions: no data added"
          - listitem: "Name: Atorvastatin Dosage: no data added Route: no data added Frequency: no data added Purpose: no data added Special Instructions: no data added"
          - listitem: "Name: Metformin Dosage: no data added Route: no data added Frequency: no data added Purpose: no data added Special Instructions: no data added"
          - listitem: + Add Medications
      - listitem:
        - text: "Goals :"
        - list:
          - listitem: "Short-Term Goals : no data added"
          - listitem: "Long-Term Goals : no data added"
          - listitem: + Add Goals
      - listitem:
        - text: "Follow-Up/Referrals :"
        - list:
          - listitem: "Follow-Up Actions : no data added"
          - listitem: "Referrals : no data added"
          - listitem: + Add Follow-Up/Referrals
      - listitem: "Summary : This 22-year-old female patient presents with a two-week history of intermittent chest pain. The pain is characterized by tightness and pressure, radiating to the left arm and jaw, and is exacerbated by physical activity and stress, and relieved by rest. The patient has a medical history of hypertension, hypercholesterolemia, and diabetes mellitus diagnosed last year. The patient's symptoms are concerning for angina pectoris. A thorough cardiac evaluation is warranted to rule out other serious conditions such as myocardial infarction. The patient is currently taking Lisinopril, Atorvastatin, and Metformin."
      - listitem: + Add Care Plan
    - text: This Note is Generated by Noki AI
  - text: Noki might make errors — please check the information before using it.
  - paragraph: Regenerating Care Plan with Explanation ...
  - progressbar
  - paragraph: Step 1 of 1
- iframe
```

# Test source

```ts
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
  231 |       await this.page.click("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[2]");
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
  276 |       await allure.step('Verify success message text', async () => {
  277 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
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
  308 |         await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  309 |       });
  310 |   
  311 |       await allure.step('Verify success message after regeneration', async () => {
> 312 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
      |                                                                 ^ Error: Timed out 5000ms waiting for expect(locator).toHaveText(expected)
  313 |       });
  314 |   
  315 |     });
  316 |   }  
  317 |   
  318 |
  319 | }
  320 |
  321 | module.exports = { PatientPage };
  322 |
```