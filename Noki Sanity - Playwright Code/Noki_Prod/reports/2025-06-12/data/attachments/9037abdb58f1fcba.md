# Test info

- Name: Regenerate SOAP Note With Edited Transcript
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\RegenerateSOAPNoteWithEditedTranscript.spec.js:8:1

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//p[text()=\'START CONVERSATION\']') resolved to 10 elements:
    1) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(5) > .MuiButtonBase-root').first()
    2) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('.ag-row-odd > div:nth-child(5) > .MuiButtonBase-root').first()
    3) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(3) > div:nth-child(5) > .MuiButtonBase-root')
    4) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(4) > div:nth-child(5) > .MuiButtonBase-root')
    5) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(5) > div:nth-child(5) > .MuiButtonBase-root')
    6) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(6) > div:nth-child(5) > .MuiButtonBase-root')
    7) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div').filter({ hasText: /^UUppulaFemaleDOB: 09\/20\/200205\/07\/2025START CONVERSATION$/ }).getByRole('button').nth(1)
    8) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(8) > div:nth-child(5) > .MuiButtonBase-root')
    9) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div:nth-child(9) > div:nth-child(5) > .MuiButtonBase-root')
    10) <p class="MuiTypography-root MuiTypography-body1 css-om5d2r">START CONVERSATION</p> aka locator('div').filter({ hasText: /^SSnigdhaFemaleDOB: 09\/20\/200205\/06\/2025START CONVERSATION$/ }).getByRole('button').nth(1)

Call log:
  - waiting for locator('//p[text()=\'START CONVERSATION\']')

    at C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:105:67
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
    - text: Patients
    - list:
      - textbox "Search Patients"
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
  - text: All Patients (393)
  - button "Create New Patient"
  - treegrid:
    - rowgroup:
      - row "Patient Details Last Updated Actions":
        - columnheader
        - columnheader "Patient Details"
        - columnheader "Last Updated"
        - columnheader "Actions"
        - columnheader
    - rowgroup:
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/11/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "U"
        - 'gridcell "Uppula Female DOB: 09/20/2002"':
          - paragraph: Uppula
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/07/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/07/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/07/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
      - row "Press SPACE to select this row.":
        - gridcell "S"
        - 'gridcell "Snigdha Female DOB: 09/20/2002"':
          - paragraph: Snigdha
          - paragraph: Female
          - paragraph: "DOB: 09/20/2002"
        - gridcell "05/06/2025"
        - gridcell "more":
          - button "more"
        - gridcell "START CONVERSATION":
          - button "START CONVERSATION":
            - paragraph: START CONVERSATION
  - button "Previous Page" [disabled]: 
  - status: Page 1 of 40
  - button "Next Page": 
- emphasis: 
```

# Test source

```ts
   5 | let editedTranscriptText = "";
   6 |
   7 | class PatientPage {
   8 |     constructor(page) {
   9 |         this.page = page;
   10 |
   11 |         //dashboard screen
   12 |         this.navigatePatient =page.locator("//span[text()='Patients']");
   13 |         this.startNewEncounterBtn = page.locator("//div[text()='Start New Encounter']");
   14 |         this.selectPatientScreen = page.locator("//div[text()='Select Patient']");
   15 |         this.selectPatientBtn = page.locator("//input[@type='radio']");
   16 |         this.navigateDashboard= page.locator("//span[text()='Dashboard']");
   17 |         this.nonDraftNoteCard = page.locator("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[1]");
   18 |         this.DraftNoteCard = page.locator("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and contains(text(),'Draft')])[1]");
   19 |
   20 |         this.proceedBtn = page.locator("//button[text()='Proceed']");
   21 |
   22 |         //patient screen
   23 |         this.createPatient = page.locator("//button[text()='Create New Patient']");
   24 |         this.patientNameInput =page.locator("//input[@name='patientName']");
   25 |         this.genderDropdown = page.locator("//div[text()='Gender']");
   26 |         this.genderFemaleOption = page.locator("//div[text()='Female']");
   27 |         this.dobInput = page.locator("//input[@placeholder='DOB']");
   28 |         this.createPatientButton = page.locator("//button[text()='Create']");
   29 |         this.successAlert = page.locator("//div[@role='alert']");
   30 |         this.clickOnPatient = page.locator("//p[@class='MuiTypography-root MuiTypography-body1 css-w53hfe']");
   31 |         this.patientEdit = page.locator("//button[contains(@class,'MuiIconButton-sizeMedium page-bg')]//*[name()='svg']");
   32 |         this.updateBtn = page.locator("//button[text()='Update']");
   33 |         
   34 |         // Conversation screen
   35 |     this.consentCheckbox = page.locator("input#consent");
   36 |     this.startConversationButton = page.locator("//button[text()='Start Conversation']");
   37 |     this.resumeConversationButton = page.locator("//button[text()='Resume Conversation']");
   38 |     this.stopButton = page.locator("//button[@aria-label='Stop']");
   39 |     this.cleaningUpText = page.locator("//span[text()='Cleaning up conversation']");
   40 |     this.step1Text = page.locator("//p[text()='Step 1 of 2']");
   41 |     this.generatingNoteText = page.locator("//span[text()='Generating SOAP note']");
   42 |     this.step2Text = page.locator("//p[text()='Step 2 of 2']");
   43 |     this.successAlert = page.locator("//div[@role='alert']");
   44 |     this.yesBtn = page.locator("//button[text()='Yes']");
   45 |     this.noBtn = page.locator("//button[text()='No']");
   46 |
   47 |     this.popup = page.locator("//div[@role='dialog']"); 
   48 |
   49 |     // SOAP Note section
   50 |     this.soapNoteTab = page.locator("//button//div[contains(text(),'SOAP Note')]");
   51 |     this.patientName = page.locator("//span[text()='Snigdha']");
   52 |     this.ageInfo = page.locator("//span[contains(text(), 'Years') and contains(text(), 'Months') and contains(text(), 'Days')]");
   53 |     this.gender = page.locator("//span[text()='Female']");
   54 |
   55 |     this.subjective = page.locator("//div[contains(text(),'Subjective')]");
   56 |     this.ccText = page.locator("//span[text()='Chief Complaint (CC)']/following-sibling::span");
   57 |     this.hpiText = page.locator("//span[text()='History of Present Illness (HPI)']/following-sibling::span");
   58 |
   59 |     this.objective = page.locator("//div[contains(text(),'Objective')]");
   60 |     this.assessment = page.locator("//div[contains(text(),'Assessment')]");
   61 |     this.plan = page.locator("//div[contains(text(),'Plan')]");
   62 |     this.additionalInfo = page.locator("//div[contains(text(),'Additional Information')]");
   63 |
   64 |     // Footer
   65 |     this.finalizeConfirmationText = page.locator("//p[text()='Are you sure to finalize the encounter and disable all the actions available ?']");
   66 |     this.startAnotherConversationBtn = page.locator("//button[text()='Start Another Conversation']");
   67 |     this.finalizeEncounterBtn = page.locator("//button[text()='Finalize Encounter']");
   68 |     this.soapNoteFooterTab = page.locator("//div[@class='w-100']//div[text()='SOAP Note']");
   69 |     this.languageInfo = page.locator("//div[@class='w-100']//div[text()='English (en-US)']");
   70 |     this.generatedBy = page.locator("//div[text()='This Note is Generated by Noki AI']");
   71 |
   72 |     this.transcriptTabButton = page.locator("//button[normalize-space()='Transcript']");
   73 |     this.showOriginalTranscriptButton = page.locator("//button[contains(text(),'Show Original Transcript')]");
   74 |     this.originalTranscriptContainer = page.locator('//p[contains(text(), "Original Transcript")]/../../div[contains(@class, "overflow-auto")]').first();
   75 |   }
   76 |
   77 |
   78 |   async navigateToPatient() {
   79 |     await allure.step('Go to Patients and click Create New Patient', async () => {
   80 |       await this.navigatePatient.click();
   81 |       await this.createPatient.click();
   82 |     });
   83 |   }
   84 |
   85 |   async editPatientFromPatientScreen(patientName) {
   86 |     await allure.step('Edit patient name from Patient screen', async () => {
   87 |       await this.navigatePatient.click();
   88 |       await this.clickOnPatient.click();
   89 |       await this.patientEdit.click();
   90 |
   91 |       if (patientName.includes('Snigdha')) {
   92 |         patientName = patientName.replace('Snigdha', 'Uppula');
   93 |       } else if (patientName.includes('Uppula')) {
   94 |         patientName = patientName.replace('Uppula', 'Snigdha');
   95 |       }
   96 |       await this.patientNameInput.fill(patientName);
   97 |       await this.updateBtn.click();
   98 |     });
   99 |   }
  100 |  
  101 |   async startConversationFromPatient() {
  102 |
  103 |     await allure.step('Click Start conversation', async () => {
  104 |       await this.navigatePatient.click();
> 105 |       await this.page.locator("//p[text()='START CONVERSATION']").click();
      |                                                                   ^ Error: locator.click: Error: strict mode violation: locator('//p[text()=\'START CONVERSATION\']') resolved to 10 elements:
  106 |       await this.page.locator("//button[text()='Acknowledge & Continue']").click();
  107 |
  108 |     });
  109 |   }
  110 |
  111 |   async enterPatientDetails(patientName, dob) {
  112 |     await allure.step('Edit patient details', async () => {
  113 |       await allure.step('Fill patient name', async () => {
  114 |         await this.patientNameInput.fill( patientName);
  115 |       });
  116 |   
  117 |       await allure.step('Click Gender dropdown menu', async () => {
  118 |                 await this.genderDropdown.click();
  119 |       });
  120 |   
  121 |       await allure.step('Select Female as gender', async () => {
  122 |         await this.genderFemaleOption.click();
  123 |       });
  124 |   
  125 |       await allure.step('Select patient Date of Birth', async () => {
  126 |         await this.dobInput.fill(dob);
  127 |       });
  128 |   
  129 |       await allure.step('Click on Create button', async () => {
  130 |         await this.createPatientButton.click();
  131 |       });
  132 |   
  133 |     });
  134 |   }
  135 |   
  136 |
  137 |  async verifyPatientSuccessMessage() {
  138 |   return await allure.step(`Verify success message after patient creation`, async () => {
  139 |     await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  140 |     const alertText = await this.successAlert.textContent();
  141 |    // allure.logStep(`Success alert text: "${alertText.trim()}"`);
  142 |     return alertText.trim();
  143 |   });
  144 | }
  145 |
  146 |
  147 |   async startNewEncounter() {
  148 |
  149 |     await allure.step('Click Start New Encounter', async () => {
  150 |     await this.startNewEncounterBtn.click();
  151 |   });
  152 |
  153 |   await allure.step('Select patient from right drawer', async () => {
  154 |     await expect(this.selectPatientScreen).toBeVisible();
  155 |
  156 |     const count = await this.selectPatientBtn.count(); 
  157 |     const randomIndex = Math.floor(Math.random() * count); 
  158 |     await this.selectPatientBtn.nth(randomIndex).click(); 
  159 |
  160 |   });
  161 |
  162 |   await allure.step('Click Proceed', async () => {
  163 |     await this.proceedBtn.click();
  164 |   });
  165 |   }  
  166 |
  167 |   async checkConsentCheckbox() {
  168 |     await allure.step('Check Consent Checkbox', async () => {
  169 |       await this.consentCheckbox.check();
  170 |     });
  171 |   }
  172 |   
  173 |   
  174 |   async startConversation() {
  175 |     await allure.step('Click Start Conversation', async () => {
  176 |         await this.startConversationButton.click();
  177 |     });
  178 |   }
  179 |
  180 |   async resumeConversation() {
  181 |     await allure.step('Click Resume Conversation', async () => {
  182 |
  183 |       await this.resumeConversationButton.click();
  184 |
  185 |       if(await this.popup.isVisible()){
  186 |         await this.yesBtn.click();
  187 |     }else{
  188 |       console.log("Popup not visible");
  189 |     }
  190 |     });
  191 |   }
  192 |
  193 |   async stopConversation(choice) {
  194 |     await allure.step('Click Stop Conversation', async () => {
  195 |         await this.stopButton.click();
  196 |
  197 |           if (await this.popup.isVisible()) {
  198 |             if (choice === 'yes') {
  199 |               await this.yesBtn.click();
  200 |               console.log("Clicked YES on popup");
  201 |             } else if (choice === 'no') {
  202 |               await this.noBtn.click();
  203 |               console.log("Clicked NO on popup");
  204 |             } 
  205 |           } else {
```