# Test info

- Name: Existing Patient SOAP note generation and Content Validation
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\GenerateSOAPNote_ExistingPatient.spec.js:8:1

# Error details

```
Error: locator.evaluate: Error: strict mode violation: locator('div.overflow-auto') resolved to 3 elements:
    1) <div class="overflow-auto ">…</div> aka locator('.overflow-auto').first()
    2) <div class="overflow-auto">…</div> aka locator('div').filter({ hasText: /^No Clinical Notes Records Found$/ }).first()
    3) <div class="overflow-auto pt-4">…</div> aka locator('.MuiBox-root > div > .overflow-auto')

Call log:
  - waiting for locator('div.overflow-auto')

    at C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:358:31
```

# Page snapshot

```yaml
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
    - text: Hello, snigdha Uppula
    - list:
      - listitem:
        - paragraph: View
        - checkbox
        - paragraph: Edit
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
        - button "Notification": "0"
        - text: S
  - text: Start New Encounter
  - paragraph: Patients
  - button
  - separator
  - table "simple table":
    - rowgroup:
      - row "Patient Details Last Updated Actions":
        - columnheader "Patient Details"
        - columnheader "Last Updated"
        - columnheader "Actions"
    - rowgroup
  - paragraph: Create Patient
  - separator
  - textbox "First Name & Last Name"
  - text: "* *"
  - textbox "DOB"
  - button "Choose date"
  - text: "*Gender"
  - combobox
  - button "Create"
  - img
  - text: Notes
  - button
  - tablist "lab API tabs example":
    - tab "Created" [selected]
    - tab "Edited"
    - tab "Finalized"
    - tab "All"
- emphasis: 
```

# Test source

```ts
  258 |       await this.hpiText.textContent();
  259 |       await expect(this.objective).toBeVisible();
  260 |       await expect(this.assessment).toBeVisible();
  261 |       await expect(this.plan).toBeVisible();
  262 |       await expect(this.additionalInfo).toBeVisible();
  263 |     });
  264 |   }
  265 |
  266 |   async validateFooterButtons() {
  267 |     await allure.step('Verify Footer Buttons and labels', async () => {
  268 |       await expect(this.startAnotherConversationBtn).toBeVisible();
  269 |       await expect(this.finalizeEncounterBtn).toBeVisible();
  270 |       await expect(this.soapNoteFooterTab).toBeVisible();
  271 |       await expect(this.languageInfo).toBeVisible();
  272 |       await expect(this.generatedBy).toBeVisible();
  273 |     });
  274 |   }
  275 |
  276 |   async finalizeEncounter() {
  277 |     await allure.step('Click Finalize Encounter', async () => {
  278 |     await this.finalizeEncounterBtn.click();
  279 |     await expect(this.finalizeConfirmationText).toBeVisible();
  280 |   });
  281 |     await allure.step('Confirm Finalize action', async () => {
  282 |     await this.click("//button[text()='Ok']");
  283 |     await this.successAlert.waitFor({ state: 'visible' });
  284 |
  285 |     });
  286 |   }
  287 |
  288 |   async verifyFinalizeSuccessMessage() {
  289 |
  290 |     await allure.step('Verify Finalize Encounter Success Message', async () => {
  291 |
  292 |      const alertText = await this.successAlert.textContent();
  293 |      return alertText.trim();
  294 |    });
  295 |
  296 |  }
  297 |
  298 |  async verifyFinalizeEncounter() {
  299 |   await allure.step('Verify Finalize button is hidden', async () => {
  300 |     await expect(this.startAnotherConversationBtn).toBeHidden();
  301 |
  302 |   });
  303 | }
  304 |  
  305 |   async goToTranscriptTab() {
  306 |     await allure.step('Open Transcript tab', async () => {
  307 |       await this.transcriptTabButton.click();
  308 |
  309 |     });
  310 |   }
  311 |
  312 |   async showOriginalTranscript() {
  313 |     await allure.step('Click Show Original Transcript', async () => {
  314 |       await this.showOriginalTranscriptButton.click();
  315 |     });
  316 |   }
  317 |
  318 |
  319 |   async getOriginalTranscript() {
  320 |    //return await allure.step('Get Original Transcript', async () => {
  321 |       await this.originalTranscriptContainer.evaluate((node) => {
  322 |         const avatarDivs = node.querySelectorAll('div.MuiAvatar-root');
  323 |         avatarDivs.forEach(div => div.remove());
  324 |       });
  325 |       return await this.originalTranscriptContainer.innerText();
  326 |   //  });
  327 |   }
  328 |
  329 |   async openExistingPatient() {
  330 |     await allure.step('Click on Dashboard', async () => {
  331 |       await this.navigateDashboard.click();
  332 |     });
  333 |   
  334 |     await allure.step('Open existing encounter from Notes widget', async () => {
  335 |       await this.nonDraftNoteCard.click();
  336 |     });
  337 |   
  338 |     await allure.step('Wait for CDSS tab to appear', async () => {
  339 |       await this.page.waitForSelector("//button[contains(text(),'CDSS')]");
  340 |     });
  341 |   }
  342 |
  343 |   async openExistingDraftPatient() {
  344 |     await allure.step('Click on Dashboard', async () => {
  345 |       await this.navigateDashboard.click();
  346 |     });
  347 |   
  348 |     await allure.step('Open existing draft encounter from Notes widget', async () => {
  349 |
  350 |       const scrollableDiv = await this.page.locator('div.overflow-auto');
  351 |       const draftNoteCardLocator = this.DraftNoteCard;
  352 |   
  353 |       // Try to click the DraftNoteCard if it is visible
  354 |       if (await draftNoteCardLocator.isVisible()) {
  355 |           await draftNoteCardLocator.click();
  356 |       } else {
  357 |           
> 358 |           await scrollableDiv.evaluate((element) => {
      |                               ^ Error: locator.evaluate: Error: strict mode violation: locator('div.overflow-auto') resolved to 3 elements:
  359 |               element.scrollTop = element.scrollHeight;
  360 |           });
  361 |   
  362 |           
  363 |           if (await draftNoteCardLocator.isVisible()) {
  364 |               await draftNoteCardLocator.click();
  365 |           } else {
  366 |               console.log("DraftNoteCard not found after scrolling.");
  367 |           }
  368 |       }
  369 |   
  370 |   });
  371 |   
  372 |   
  373 |     await allure.step('Wait for CDSS tab to appear', async () => {
  374 |       await this.page.waitForSelector("//button[contains(text(),'CDSS')]");
  375 |     });
  376 |
  377 |     await allure.step('Verify SOAP Note tab is not visible', async () => {
  378 |       expect(await this.page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(false);
  379 |     });
  380 |   }
  381 |   
  382 |   async verifySectionsVisible() {
  383 |     await allure.step('Verify CDSS tab is visible', async () => {
  384 |       expect(await this.page.isVisible("//button[contains(text(),'CDSS')]")).toBe(true);
  385 |     });
  386 |   
  387 |     await allure.step('Verify Transcript tab is visible', async () => {
  388 |       expect(await this.page.isVisible("//button[contains(text(),'Transcript')]")).toBe(true);
  389 |     });
  390 |   
  391 |     await allure.step('Verify SOAP Note tab is visible', async () => {
  392 |       expect(await this.page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(true);
  393 |     });
  394 |   }
  395 |
  396 |   // generate template
  397 |   async generateTemplate(templateName, successMessage) {
  398 |     await allure.step('Click Select Template button', async () => {
  399 |       await this.page.click("//button[text()='Select Template']");
  400 |     });
  401 |   
  402 |     await allure.step(`Select the template: ${templateName}`, async () => {
  403 |
  404 |       await allure.step('Wait for the template to be visible', async () => {
  405 |         await this.page.waitForSelector(`//span[contains(text(),'${templateName}')]`, { state: 'visible' });
  406 |       });
  407 |     
  408 |       await allure.step('Click on the template name', async () => {
  409 |         await this.page.click(`//span[contains(text(),'${templateName}')]`);
  410 |       });
  411 |     
  412 |       await allure.step('Wait for generation step UI to appear', async () => {
  413 |         await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
  414 |       });
  415 |     
  416 |       await allure.step('Wait for success alert to be visible', async () => {
  417 |         await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  418 |       });
  419 |     
  420 |       await allure.step(`Verify success message: "${successMessage}"`, async () => {
  421 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
  422 |       });
  423 |     
  424 |       await allure.step(`"${templateName}" tab appears on screen`, async () => {
  425 |         await this.page.waitForTimeout(10000);
  426 |         await this.page.waitForSelector(`//div[contains(text(),'${templateName}')]`, { state: 'visible' });
  427 |         expect(await this.page.isVisible(`//div[contains(text(),'${templateName}')]`)).toBe(true);
  428 |       });
  429 |       
  430 |      await allure.step(`Check content availability in "${templateName}" tab`, async () => {
  431 |      const contentLocator = this.page.locator(`//div[@class='p-1 px-2 h-100']`);
  432 |      const content = await contentLocator.textContent();
  433 |
  434 |    if (content && content.trim().length > 0) {
  435 |     await allure.step(`Generated template content: "${content.trim()}"`, async () => {});
  436 |     } else {
  437 |     await allure.step('No data found in the generated template', async () => {});
  438 |    }
  439 |     });
  440 |   });
  441 |   }
  442 |   
  443 |    // Regenerate template
  444 |    async regenerateTemplate(templateName, successMessage) {
  445 |     await allure.step(`Regenerate the template: ${templateName}`, async () => {
  446 |   
  447 |       await allure.step('Click on the generated template', async () => {
  448 |         await this.page.click(`//div[contains(text(),'${templateName}')]`);
  449 |       });
  450 |   
  451 |       await allure.step('Click on the regenerate icon', async () => {
  452 |         await this.page.click("//div[@class='d-flex align-items-center gap-2']//div//*[name()='svg']");
  453 |       });
  454 |   
  455 |       await allure.step('Click on Yes to confirm regeneration', async () => {
  456 |         await this.yesBtn.click();
  457 |       });
  458 |   
```