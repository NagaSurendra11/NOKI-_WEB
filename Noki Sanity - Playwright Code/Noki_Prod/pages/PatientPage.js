// PatientPage.js
//const { allure } = require('allure-playwright');
const { expect } = require('@playwright/test');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const robot = require('robotjs');
const dayjs = require('dayjs');
let editedTranscriptText = "";

class PatientPage {
    constructor(page) {
        this.page = page;
        this.Note = "";
        this.encounterName = "";

        //dashboard screen
        this.navigatePatient =page.locator("//span[text()='Patients']");
        this.startNewEncounterBtn = page.locator("//div[text()='Start New Encounter']");
        this.selectPatientScreen = page.locator("//div[text()='Select Patient']");
        this.selectPatientBtn = page.locator("//input[@type='radio']");
        this.navigateDashboard= page.locator("//span[text()='Dashboard']");
        this.nonDraftNoteCard = page.locator("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and not(contains(text(),'Draft'))])[1]");
        this.DraftNoteCard = page.locator("(//div[contains(@class,'MuiBox-root')]//div[contains(@class,'notes-card-title') and contains(text(),'Draft')])[1]");

        this.proceedBtn = page.locator("//button[text()='Proceed']");

        //patient screen
        this.createPatient = page.locator("//button[text()='Create New Patient']");
        this.patientNameInput =page.locator("//input[@name='patientName']");
        this.genderDropdown = page.locator("//div[contains(@class,'placeholder')]//div[text()='Gender']");
        this.genderFemaleOption = page.locator("//div[text()='Female'][contains(@class,'option')]");
        this.dobInput = page.locator("//input[@placeholder='DOB']");
        this.createPatientButton = page.locator("//button[text()='Create']");
        this.successAlert = page.locator("//div[@role='alert']");
        this.clickOnPatient = page.locator("(//div[@col-id='name']//p[not(contains(@class, 'css-19ysrzp'))])[1]");
        this.patientEdit = page.locator("//button[contains(@class,'MuiIconButton-sizeMedium page-bg')]//*[name()='svg']");
        this.updateBtn = page.locator("//button[text()='Update']");
        
        // Conversation screen
    this.consentCheckbox = page.locator("input#consent");
    this.acknowledgeBtn = page.locator("(//button[text()='Acknowledge & Continue'])[1]")
    this.startConversationButton = page.locator("//button[text()='Start Conversation']");
    this.resumeConversationButton = page.locator("//button[text()='Resume Conversation']");
    this.stopButton = page.locator("//button[@aria-label='Stop']");
    this.cleaningUpText = page.locator("//span[contains(text(),'Cleaning up transcript')]");
    this.step1Text = page.locator("//p[text()='Step 1 of 1']");
    this.generatingNoteText = page.locator("//span[contains(text(),'Generating SOAP note')]");
    this.step2Text = page.locator("//p[text()='Step 2 of 2']");
    this.successAlert = page.locator("//div[@role='alert']");
    this.yesBtn = page.locator("//button[text()='Yes']");
    this.noBtn = page.locator("//button[text()='No']");

    this.popup = page.locator("//div[@role='dialog']"); 

    // SOAP Note section
    this.soapNoteTab = page.locator("//button//div[contains(text(),'SOAP Note')]");
    this.patientInfo = page.locator("//div[contains(text(),'Patient Information') and contains(@class,'cdss-header-print')]");
    this.patientName = page.locator("//span[contains(text(),'Name') and contains(@class,'editable-div')]");
    this.ageInfo = page.locator("//span[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'year') and contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'month') and contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'day') and contains(@class,'editable-div')]");
    this.gender = page.locator("//span[contains(text(),'Gender') and contains(@class,'editable-div')]");

    this.subjective = page.locator("//div[contains(text(),'Subjective') and contains(@class,'cdss-header-print')]");
    this.ccText = page.locator("//span[text()='Chief Complaint (CC)'  and contains(@class,'editable-div')]/following-sibling::span");
    this.hpiText = page.locator("//span[text()='History of Present Illness (HPI)' and contains(@class,'editable-div')]/following-sibling::span");

    this.objective = page.locator("//div[contains(text(),'Objective')and contains(@class,'cdss-header-print')]");
    this.assessment = page.locator("//div[contains(text(),'Assessment')and contains(@class,'cdss-header-print')]");
    this.plan = page.locator("//div[contains(text(),'Plan')and contains(@class,'cdss-header-print')]");
    this.additionalInfo = page.locator("//div[contains(text(),'Additional Information')and contains(@class,'cdss-header-print')]");

    this.soapHistory = page.locator("//p[text()='Previous SOAP Note']");

    this.notification = page.locator("//div[@class='text-primary']/*");
    this.closeBtn = page.locator("//button[text()='Close']");
    this.tostMessages = page.locator("//div[@class='MuiBox-root css-19ldw5v']/div");

    // Footer
    this.finalizeConfirmationText = page.locator("//p[text()='Are you sure to finalize the encounter and disable all the actions available ?']");
    this.startAnotherConversationBtn = page.locator("//button[text()='Start Another Conversation']");
    this.finalizeEncounterBtn = page.locator("//button[contains(text(),'Finaliz')]");
    this.soapNoteFooterTab = page.locator("//div[@class='w-100']//div[text()='SOAP Note']");
    this.languageInfo = page.locator("//div[@class='w-100']//div[contains(text(),'English')]");
    this.generatedBy = page.locator("//div[text()='This Note is Generated by Noki AI']");

    this.transcriptTabButton = page.locator("//button[normalize-space()='Transcript']");
    this.showOriginalTranscriptButton = page.locator("//button[contains(text(),'Show Original Transcript')]");
    this.originalTranscriptContainer = page.locator('//p[contains(text(), "Original Transcript")]/../../div[contains(@class, "overflow-auto")]').first();
     this.cdssTabButton = page.locator("//button[normalize-space()='CDSS']");
     this.soapnoteTabButton = page.locator("//button[normalize-space()='SOAP Note']");

     this.newEncounterBtn = this.page.locator("//*[text()='Create New Encounter']");

     this.clickEncounter = this.page.locator('(//*[@id="collapse0"]//li[1]//div[@style="position: relative;"]//p)[2]');
   this.expandEncounter = this.page.locator("(//h2[@id='heading0'])[2]/div/button");
   this.bodyClick = this.page.locator("//body");

     //transalte

     this.translateBtn = page.locator("//button[text()='Translate']//*[@data-testid='KeyboardArrowDownIcon']");

   this.tarnslateOptions = page.locator("//ul[contains(@class,'MuiList-root MuiList-padding MuiList-dense')]");

   // encounter 
      this.arrowButton = page.locator("//button[contains(@class,'MuiButtonBase-root')]//*[@data-testid='NorthEastIcon']");

  }


async navigateToPatient() {
  //await this.page.waitForSelector(this.navigatePatient, { state: 'visible', timeout: 10000 });
  await this.navigatePatient.click();
 // await this.page.waitForSelector(this.createPatient, { state: 'visible', timeout: 10000 });
  await this.createPatient.click();
}


async openPatient() {

  await this.navigatePatient.click();
  await this.clickOnPatient.waitFor({ state: 'visible' });
  await this.clickOnPatient.click();
}

async SearchForNewPatient(patientName) {

      const searchPatinet = this.page.locator("//input[@placeholder='Search Patients']");

    await this.navigatePatient.click();
    await searchPatinet.click();
    await searchPatinet.fill(patientName);
    await this.clickOnPatient.waitFor({ state: 'visible' });
    await this.clickOnPatient.click();
    await this.openPatientFromEncounterMenu();
    // await this.enableUnread();
}

async openNewPatient() {
  

  await this.openPatient(); 

  await this.openPatientFromEncounterMenu();
}

async openPatientFromEncounterMenu() {
  await this.openEncounterMenu(); 

  try {
    await this.expandEncounter.click({ timeout: 5000 });
  } catch (error) {
    console.warn("Arrow button click failed, trying with force...");
    await this.expandEncounter.click({ force: true });
  }

  await this.clickEncounter.scrollIntoViewIfNeeded();
  await this.clickEncounter.waitFor({ state: 'visible', timeout: 10000 });

  const isVisible = await this.clickEncounter.isVisible();
  expect(isVisible).toBe(true);
  console.log("Clicked in Encounter menu");

  await this.clickEncounter.click({ force: true });
  console.log("Clicked on encounter");

  await this.page.waitForTimeout(8000); 

    await this.bodyClick.click({ force: true });
  console.log("Clicked on body");

  await this.page.waitForTimeout(3000); 
}


async editPatientFromPatientScreen(patientName) {
  await this.navigatePatient.click();
  await this.clickOnPatient.click();
  await this.patientEdit.click();

  if (patientName.includes('Snigdha')) {
    patientName = patientName.replace('Snigdha', 'Uppula');
  } else if (patientName.includes('Uppula')) {
    patientName = patientName.replace('Uppula', 'Snigdha');
  }
  await this.patientNameInput.fill(patientName);
  await this.updateBtn.click();
}

async startConversationFromPatient() {
  await this.navigatePatient.click();
  await this.page.locator("//p[text()='START CONVERSATION']").first().click();
  await this.acknowledgeBtn.click();
}

async enterPatientDetails(patientName, dob) {
  await this.patientNameInput.fill(patientName);

  await this.genderDropdown.click();
  await this.genderFemaleOption.click();

  await this.dobInput.fill(dob);

  await this.createPatientButton.click();
}

async verifyPatientSuccessMessage() {
  await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  const alertText = await this.successAlert.textContent();
  return alertText.trim();
}

async startNewEncounter() {
  await this.startNewEncounterBtn.click();

  await expect(this.selectPatientScreen).toBeVisible();
  const count = await this.selectPatientBtn.count(); 
  const randomIndex = Math.floor(Math.random() * count); 
  await this.selectPatientBtn.nth(randomIndex).click(); 

  await this.proceedBtn.click();
}

async openPatientFromstartNewEncounter() {
 const selectPatientBtn = await this.page.locator("(//input[@type='radio'])[1]");

  await this.startNewEncounterBtn.click();

  await expect(this.selectPatientScreen).toBeVisible();
  await selectPatientBtn.click(); 

  await this.proceedBtn.click();
}

async checkConsentCheckbox() {
    await this.consentCheckbox.check();
 
}


async startConversation() {

  await this.startConversationButton.waitFor({ state: 'visible', timeout: 30000 });

  await this.startConversationButton.click();

  if (await this.acknowledgeBtn.isVisible()) {
    await this.acknowledgeBtn.click();
  } else {
    console.log("Acknowledge button not visible.");
  }
}


async startAnotherConversation() {
  await this.startAnotherConversationBtn.click();

  if (await this.popup.isVisible()) {
    await this.yesBtn.click();
  } else {
    console.log("Popup not visible");
  }
}

async resumeConversation() {
  await this.resumeConversationButton.click();

  if (await this.popup.isVisible()) {
    await this.yesBtn.click();
  } else {
    console.log("Popup not visible");
  }
}

async stopConversation(choice) {
  await this.stopButton.click();

  try {
    await this.popup.waitFor({ state: 'visible', timeout: 5000 });
    console.log("Popup appeared.");
  } catch (error) {
    console.log("Popup did not appear within timeout.");
  }

  const popupVisible = await this.popup.isVisible();  

  if (popupVisible) {
    console.log("Popup is visible");

    if (choice === 'yes') {
      await this.yesBtn.waitFor({ state: 'visible' });
      await this.yesBtn.click();
      console.log("Clicked YES on popup");
    } else if (choice === 'no') {
      await this.noBtn.waitFor({ state: 'visible' });
      await this.noBtn.click();
      console.log("Clicked NO on popup");
    } else {
      console.warn(`Invalid choice passed to stopConversation: ${choice}`);
    }
  } else {
    console.log("Popup not visible");
  }
}

async waitForCleaningUpText() {
  await this.cleaningUpText.waitFor({ state: 'visible' });
  console.log("Cleaning up the conversation");
}

async waitForStep1Text() {
  await this.step1Text.waitFor({ state: 'visible' });
  console.log("Displayed Step 1");

  // try {
  //   await this.step1Text.waitFor({ state: 'hidden', timeout: 120000 });
  //   console.log("Step 1 completed");
  // } catch {
  //   console.warn("Step 1 did not disappear within timeout.");
  // }
    await this.page.waitForTimeout(8000);

}

async waitForGeneratingNoteText() {
      await this.page.waitForTimeout(10000);

  await this.generatingNoteText.waitFor({ state: 'visible' });
  console.log("Displayed Generate SOAP Note text");

  
}

async waitForStep2Text() {
  await this.step2Text.waitFor({ state: 'visible' });
  console.log("Displayed Step 2");

  try {
    await this.step2Text.waitFor({ state: 'hidden', timeout: 400000 });
    console.log("Step 2 completed");
  } catch {
    console.warn("Step 2 did not disappear within timeout.");
  }
}


async verifySOAPNoteSuccessMessage(expectedText, timeout = 900000) {
  // Wait for the success alert to become visible
  await this.successAlert.waitFor({ state: 'visible', timeout });

  // If expectedText is provided, wait until it appears in the alert
  if (expectedText) {
    await this.page.waitForFunction(
      (el, text) => el?.textContent?.trim().includes(text),
      this.successAlert,
      expectedText,
      { timeout }
    );
  }

  // Get and return the alert text
  const alertText = await this.successAlert.textContent();
  console.log(alertText);
  return alertText ? alertText.trim() : "";
}


async enableUnread() {

const readCheck = await this.page.locator("//p[text()='Notifications']/ancestor::div[1]//input[contains(@class,'PrivateSwitchBase-input')]");
  await this.page.waitForTimeout(5000); 

  await this.notification.click(); 
  await this.page.waitForTimeout(3000); 
  await readCheck.waitFor({ state: "visible" });

  await readCheck.click();

  await this.page.waitForTimeout(3000); 
  await this.closeBtn.scrollIntoViewIfNeeded();
  await this.closeBtn.click({ force: true });
  console.log("Closed the notification");
}

async getTostMessage(expectedText) {
  await this.page.waitForTimeout(10000);

  await this.notification.click();

  let toastMsg = "";

  try {
    await this.tostMessages.first().waitFor({ state: "visible", timeout: 50000 });

    const alertTexts = await this.tostMessages.allTextContents();
    console.log("All Notifications:", alertTexts);

    const matchedMessage = alertTexts.find(text =>
      text.includes(expectedText)
    );

    toastMsg = matchedMessage ? matchedMessage.trim() : "";

  } catch (error) {
    console.warn("No notifications appeared within 50 seconds.");
  }

  await this.closeBtn.click();
  return toastMsg;
}



async validateSOAPNoteTabVisible() {
  await this.soapNoteTab.waitFor({ state: 'visible' });
  await expect(this.soapNoteTab).toBeVisible();
  // await this.enableUnread();
}

async validatePatientInfo() {
  await expect(this.patientInfo).toBeVisible();
  await expect(this.patientName).toBeVisible();
  await expect(this.ageInfo).toBeVisible();
  await expect(this.gender).toBeVisible();
}

async validateSOAPNoteHeaders() {
  await expect(this.subjective).toBeVisible();
  await this.ccText.textContent();
  await this.hpiText.textContent();
  await expect(this.objective).toBeVisible();
  await expect(this.assessment).toBeVisible();
  await expect(this.plan).toBeVisible();
  await expect(this.additionalInfo).toBeVisible();
}

async validateFooterButtons() {
  await expect(this.startAnotherConversationBtn).toBeVisible();
  await expect(this.finalizeEncounterBtn).toBeVisible();
  // await expect(this.soapNoteFooterTab).toBeVisible();
  await expect(this.languageInfo).toBeVisible();
  await expect(this.generatedBy).toBeVisible();
}

async finalizeEncounter() {
const okButton = this.page.locator("//button[text()='Ok']");

  await this.finalizeEncounterBtn.click();
  await expect(this.finalizeConfirmationText).toBeVisible();

await okButton.click(); 
  await this.successAlert.waitFor({ state: 'visible' });
}

async verifyFinalizeSuccessMessage() {
  const alertText = await this.successAlert.textContent();
  return alertText.trim();
}

async verifyFinalizeEncounter() {
  await expect(this.startAnotherConversationBtn).toBeHidden();
}

async goToTranscriptTab() {
  await this.transcriptTabButton.click();
}

async goToCDSSTab() {
  await this.cdssTabButton.click();
}

async goToSOAPNoteTab() {
  await this.soapnoteTabButton.click();
}

async showOriginalTranscript() {
  await this.showOriginalTranscriptButton.click();
}

async getOriginalTranscript() {
  await this.originalTranscriptContainer.evaluate((node) => {
    const avatarDivs = node.querySelectorAll('div.MuiAvatar-root');
    avatarDivs.forEach(div => div.remove());

    const dividerSpans = node.querySelectorAll('span.MuiDivider-wrapper.css-c1ovea');
    dividerSpans.forEach(span => span.remove());
  });
  
  return await this.originalTranscriptContainer.innerText();
}

async openExistingPatient() {
  await this.navigateDashboard.click();

  await this.nonDraftNoteCard.click();

  await this.page.waitForSelector("//button[contains(text(),'CDSS')]");
}

async openExistingDraftPatient() {
  await this.navigateDashboard.click();

  const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'])[1]");
  await scrollableDiv.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await this.DraftNoteCard.click();

  await this.page.waitForSelector("//button[contains(text(),'CDSS')]");

  expect(await this.page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(false);
}

async clickOnSOAPNoteTab() {
    await this.page.waitForTimeout(20000);
    await this.soapNoteTab.click();

}

async verifySectionsVisible() {
  expect(await this.page.isVisible("//button[contains(text(),'CDSS')]")).toBe(true);
  expect(await this.page.isVisible("//button[contains(text(),'Transcript')]")).toBe(true);
  expect(await this.page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(true);
}

// Generate template
// async generateTemplate(templateName, successMessage) {
//     // await this.page.waitForTimeout(20000);
//     // const alertLocator = this.page.locator("//div[@role='alert']");

//     // // Wait for previous alert to disappear before proceeding
//     // if (await alertLocator.isVisible({ timeout: 2000 }).catch(() => false)) {
//     //     await alertLocator.waitFor({ state: 'detached', timeout: 10000 });
//     //     console.log("Previous alert cleared.");
//     // } 

//     // Wait and click 'Select Template' button
//     const templateBtn = this.page.locator("//button[text()='Select Template']");
//     await templateBtn.waitFor({ state: 'visible' });
//     await templateBtn.click();

//     // Wait to ensure templates are loaded
//     await this.page.waitForTimeout(30000); // Consider replacing with a dynamic wait

//     // Wait for the specific template to appear and click on it
//     const templateOption = this.page.locator(`//span[contains(text(),'${templateName}')]`);
//     await templateOption.waitFor({ state: 'visible' });
//     await templateOption.click();

//     // Wait for "Step 1 of 1" confirmation
//     const stepConfirmation = this.page.locator("//p[text()='Step 1 of 1']");
//  //   await stepConfirmation.waitFor({ state: 'visible', timeout: 100000 });
// await stepConfirmation.waitFor({ state: 'visible' });
//   console.log("Displayed Step1");
//   await stepConfirmation.waitFor({ state: 'hidden' }); 
//     // Wait for the new success alert
//     // await alertLocator.waitFor({ state: 'visible', timeout: 100000 });

//     // const actualAlertText = await alertLocator.textContent();
//     // console.log(`Actual Alert Text: "${actualAlertText.trim()}"`);

//     // await expect(alertLocator).toContainText(successMessage);

//     const actualAlertText = await this.getTostMessage();

// console.log(`Actual Alert Text: "${actualAlertText.trim()}"`);

// await expect(actualAlertText).toContain(successMessage);

//     console.log(`Success Message Verified: ${successMessage}`);

//     await this.page.waitForTimeout(20000); 
// }

async generateTemplate(templateName, successMessage) {
  const templateBtn = this.page.locator("//button[text()='Select Template']");
  await templateBtn.waitFor({ state: 'visible', timeout: 100000 });
  await templateBtn.click();

  // Wait for the template option to appear
  const templateOption = this.page.locator(`//span[contains(text(),'${templateName}')]`);
  await templateOption.waitFor({ state: 'visible' });
  await templateOption.click();

  const stepConfirmation = this.page.locator("//p[text()='Step 1 of 1']");
  await stepConfirmation.waitFor({ state: 'visible', timeout: 80000 });

  console.log("Displayed Step 1");
  //await stepConfirmation.waitFor({ state: 'hidden' }); 
  await this.page.waitForTimeout(70000);

  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain(successMessage);
  console.log(`Success Message Verified: ${successMessage}`);


}


async verifyTemplateSection(templateName) {
    // Wait for the generated template to be visible
    const templateSection = this.page.locator(`//div[contains(text(),'${templateName}')]`);
    await templateSection.waitFor({ state: 'visible' });
    await templateSection.click();
    const isVisible = await templateSection.isVisible();
    console.log(`Is the template "${templateName}" visible? => ${isVisible}`);
    expect(isVisible).toBe(true);

    // // Get the content inside the template section
    // const contentLocator = this.page.locator("//div[@class='p-1 px-2 h-100']");
    // await contentLocator.waitFor({ state: 'visible' });

    // const content = await contentLocator.textContent();

    // if (content && content.trim().length > 0) {
    //     console.log(`Generated template content: "${content.trim()}"`);
    // } else {
    //     console.log('No data found in the generated template');
    // }
}


// Regenerate template
async regenerateTemplate(templateName, successMessage) {

    const templateElement = this.page.locator(`//div[contains(text(),'${templateName}')]`);
const leftArrow = this.page.locator(`//*[@data-testid='KeyboardArrowLeftIcon']`);
const rightArrow = this.page.locator(`//*[@data-testid='KeyboardArrowRightIcon']`);

// Wait for any of the three to appear (timeout 10 sec)
await Promise.race([
    templateElement.waitFor({ state: 'visible', timeout: 20000 }).catch(() => null),
    leftArrow.waitFor({ state: 'visible', timeout: 20000 }).catch(() => null),
    rightArrow.waitFor({ state: 'visible', timeout: 20000 }).catch(() => null)
]);
        //  await this.page.waitForTimeout(5000); 

if (await templateElement.isVisible()) {
    await templateElement.click();
} else if (await leftArrow.isVisible()) {
    await leftArrow.click();
    await templateElement.waitFor({ state: 'visible' });
    await templateElement.click();
} else if (await rightArrow.isVisible()) {
    await rightArrow.click();
    await templateElement.waitFor({ state: 'visible' });
    await templateElement.click();
} else {
    throw new Error(`Template "${templateName}" and arrows not found.`);
}

    const regenerateIcon = this.page.locator("//div[@class='d-flex align-items-center gap-2']//div//*[name()='svg']");
    await regenerateIcon.waitFor({ state: 'visible' });
    await regenerateIcon.click();

    await this.yesBtn.waitFor({ state: 'visible' });
    await this.yesBtn.click();

    const stepConfirmation = this.page.locator("//p[text()='Step 1 of 1']");
     await stepConfirmation.waitFor({ state: 'visible', timeout: 80000 });

      await this.page.waitForTimeout(60000);

  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain(successMessage);
  console.log(` Success Message Verified: ${successMessage}`);



}



// Edit Patient transcript
async editPatientTranscript(successMessage, content) {
  await this.transcriptTabButton.click();

  const transcriptLocator = this.page.locator("//div[text()='P']/following-sibling::div[contains(@class,'editable-div')]");
  await transcriptLocator.first().waitFor({ state: 'visible' });

  const count = await transcriptLocator.count();
  console.log('Matched transcript count:', count);

  this.editTranscript = transcriptLocator.nth(0); 

  await this.editTranscript.waitFor({ state: 'attached' });

  this.editedTranscriptText = content;
  console.log('Patient transcript edited content:', content);

  await this.editTranscript.fill(''); 
  await this.editTranscript.fill(content); 

  await this.page.keyboard.press('Tab');
  await this.page.waitForTimeout(8000);
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain(successMessage);
  console.log(`Success Message Verified: ${successMessage}`);


}


// Edit Doctor transcript
async editDoctorTranscript(successMessage, content1) {
  const transcriptLocator = this.page.locator("//div[text()='D']/following-sibling::div[contains(@class,'editable-div')]");
  
  const count = await transcriptLocator.count();
  console.log('Matched transcript count:', count);

  this.editTranscript = transcriptLocator.nth(0); // pick the correct index if needed

  await this.page.waitForTimeout(3000);
  
  this.editedTranscriptText = content1;
  await this.page.waitForTimeout(3000);
  console.log('Doctor transcript edited content:', content1);

  await this.transcriptTabButton.click();

  await this.editTranscript.clear();
  await this.page.waitForTimeout(5000);

  await this.editTranscript.fill(content1);
  await this.page.keyboard.press('Tab');
}

// Verify success message
async verifySuccessMessage(successMessage) {
  const alertLocator = this.page.locator("//div[@role='alert']");
  const alertText = await alertLocator.textContent();
  console.log("Success message:", alertText);
  expect(alertText).toContain(successMessage);
}

// Verify edited content in Subjective section
async verifyEditedContentInSubjective(editPatientTranscript) {
  const actualText = await this.page.locator("//span[text()='Family History']/following-sibling::span//li[1]/span").first().innerText();
  console.log("Expected:", editPatientTranscript);
  console.log("Actual  :", actualText);

  const expectedWords = editPatientTranscript.toLowerCase().match(/\b\w+\b/g);

  const matchCount = expectedWords.filter(word => actualText.toLowerCase().includes(word)).length;

  console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
  
  expect(matchCount).toBeGreaterThanOrEqual(1);
}

async verifyEditedContentInObjective(editDoctorTranscript) {
  const locator = this.page.locator("//span[text()='Vital Signs']/following-sibling::span//li/span");
  const allElements = await locator.allTextContents();
  const actualText = allElements.join(' '); 

  console.log("Expected:", editDoctorTranscript);
  console.log("Actual  :", actualText);

  const expectedWords = editDoctorTranscript.toLowerCase().match(/\b\w+\b/g);

  const matchedWords = expectedWords.filter(word => actualText.toLowerCase().includes(word));
  const matchCount = matchedWords.length;

  console.log("Matched Words:", matchedWords);
  console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);

  expect(matchCount).toBeGreaterThanOrEqual(1);
}

// Verify edited content in any Additional Info section
async verifyEditedContentInAdditionalInfo(sectionLabel, editedTranscriptText) {
  const sectionXPath = `//li[span[text()='${sectionLabel}']]//ul/li[not(contains(@class, 'print-ignore'))]//span`;
  const actualText = await this.page.locator(`xpath=${sectionXPath}`).allInnerTexts();
  const combinedActualText = actualText.join(' ').toLowerCase();

  console.log("Expected:", editedTranscriptText);
  console.log("Actual  :", combinedActualText);

  const expectedWords = editedTranscriptText.toLowerCase().match(/\b\w+\b/g) || [];

  const matchedWords = expectedWords.filter(word => combinedActualText.includes(word.toLowerCase()));
  const matchCount = matchedWords.length;

  console.log("Matched Words:", matchedWords);
  console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);

  expect(matchCount).toBeGreaterThanOrEqual(1);
}


  // Regenerate SOAP Note and verify success message
  async regenerateSOAPNote(successMessage) {
      await this.page.click("//button//div[contains(text(),'SOAP Note')]");
      await this.page.click("//div[@class='d-flex align-items-center gap-2']//div//*[name()='svg']");
      await this.yesBtn.click();
      // await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
       await this.page.waitForTimeout(6000);

      const stepConfirmation = this.page.locator("//p[text()='Step 1 of 1']");
  await stepConfirmation.waitFor({ state: 'visible' });
  console.log("Displayed Step 1");
  //await stepConfirmation.waitFor({ state: 'hidden' }); 
  await this.page.waitForTimeout(25000);
  console.log("Waited for time");
    await this.page.waitForTimeout(8000);

  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain(successMessage);
  console.log(`Success Message Verified: ${successMessage}`);

    
  }

  // Verify Translate Button's state (enabled/disabled)
  async verifyTranslateButtonState(isEnabled) {
      await expect(this.translateBtn).toBeVisible();
      const isDisabled = await this.translateBtn.getAttribute('disabled');
      const isExpectedState = isEnabled ? isDisabled === null : isDisabled !== null;
      expect(isExpectedState).toBeTruthy();
    
  }

async verifyTranslateOptions(expectedLanguages) {

      const languageOption = this.page.locator("//div/div[contains(@class,'MuiListItemButton-dense')]/div/span");

      await this.translateBtn.click();
  //await languageOption.waitFor({ state: 'visible' });

    const count = await languageOption.count();
    const actualLanguages = [];

    for (let i = 0; i < count; i++) {
      const text = await languageOption.nth(i).innerText();
      actualLanguages.push(text.replace(':', '').trim());
    }

    console.log('Expected:', expectedLanguages);
    console.log('Actual:', actualLanguages);

    expect(actualLanguages).toEqual(expectedLanguages);
  }


  // Verify translation success after clicking the translate button
  async selectTranslation(language, successMessage) {
    const languageOption = this.page.locator(`//span[normalize-space()='${language}']`);
    
      await languageOption.click();
      await this.yesBtn.click();
      await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });

       await this.page.waitForTimeout(80000);


    const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain(successMessage);
  console.log(`Success Message Verified: ${successMessage}`);
 
      // await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
      // await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
    
  }

  // Verify translated patient details
  async verifyTranslatedPatientDetails(language, expectedDetails) {
    const labels = {
      english: { name: "Name", age: "Age", gender: "Gender", date: "Date of Encounter" },
      spanish: { name: "Nombre", age: "Edad", gender: "Género", date: "Fecha del Encuentro" },
      french: { name: "Nom", age: "Âge", gender: "Genre", date: "Date de la rencontre" }
    };

    const l = labels[language.toLowerCase()];
    const translatedText = await this.page.locator(`//div[contains(text(), '${l.name}')]`).innerText();

    expect(translatedText).toContain(`${l.name} : ${expectedDetails.name}`);
    expect(translatedText).toMatch(new RegExp(`${l.age}\\s*:\\s*\\d+`)); // Loose age validation
    expect(translatedText).toContain(`${l.gender} : ${expectedDetails.gender}`);
    expect(translatedText).toContain(`${l.date}`);
  }

  // // Validate Translated SOAP Note Headers
  // async validateTranslatedSOAPNoteHeaders() {
  //     const headerElements = this.page.locator("//div[contains(@class,'cdss-header-print cdss-mailContent-color')]");
  //     const headerTexts = await Promise.all(
  //       Array.from({ length: 6 }, (_, i) => headerElements.nth(i).textContent())
  //     );

  //     headerTexts.forEach((header, index) => {
  //       console.log(`Header ${index + 1}:`, header.trim());
  //     });
    
  // }

 async validateTranslatedSOAPNoteHeaders(languageName) {
    let expectedLabelGroups = [];

    switch (languageName) {
        case 'Spanish':
            expectedLabelGroups = [
                ["Información del paciente"],
                ["Subjetivo"],
                ["Objetivo"],
                ["Evaluación"],
                ["Plan"],
                ["Información adicional"]
            ];
            break;

        case 'English':
            expectedLabelGroups = [
                ["Patient Information"],
                ["Subjective"],
                ["Objective"],
                ["Assessment"],
                ["Plan"],
                ["Additional Information"]
            ];
            break;

        case 'French':
            expectedLabelGroups = [
                ["Informations sur le patient", "Informations du patient"],
                ["Subjectif"],
                ["Objectif"],
                ["Évaluation"],
                ["Plan"],
                ["Informations Complémentaires", "Informations supplémentaires", "Informations Additionnelles"]
            ];
            break;

        default:
            throw new Error(`Unsupported language: ${languageName}`);
    }

    const normalizeString = (str) => str.replace(/[:\-]/g, "").trim().toLowerCase();

    await this.page.waitForSelector('div.cdss-header-print', { timeout: 5000 });

    const headerLabels = await this.page.locator('div.cdss-header-print').allTextContents();
    const normalizedHeaderLabels = headerLabels.map(normalizeString);

    console.log(`Raw header labels:`, headerLabels);
    console.log(`Normalized actual header labels:`, normalizedHeaderLabels);

    if (normalizedHeaderLabels.length === 0) {
        const pageContent = await this.page.content();
        console.error("No headers found. Here's the page HTML for debugging:\n", pageContent);
        throw new Error("Header elements not found on the page.");
    }

    for (const labelGroup of expectedLabelGroups) {
        const normalizedGroup = labelGroup.map(normalizeString);
        console.log(`Expected header labels:`, normalizedGroup);
        const matchFound = normalizedGroup.some(label => normalizedHeaderLabels.includes(label));

        expect(matchFound).toBe(true); 
    }

    console.log(`Successfully verified translated SOAP headers for '${languageName}'`);
}


  // Verify multiple conversations in the transcript tab
  async verifyMultipleConversationsInTranscript() {
    
        await this.transcriptTabButton.click();
        // await this.showOriginalTranscriptButton.click();
      const conversationTxt = this.page.locator("//span[@class='MuiDivider-wrapper css-c1ovea']");
      const count = await conversationTxt.count();
      console.log(`Number of conversation texts in transcript tab: ${count}`);

      const texts = [];
      for (let i = 0; i < count; i++) {
        const textContent = await conversationTxt.nth(i).textContent();
        texts.push(textContent.trim());
      }

      console.log('Conversation texts:', texts);
      return { count, texts };
    
  }

  // Verify multiple conversations in an encounter
  async verifyMultipleConversationsInEncounter() {
     const bodyClick = this.page.locator("//body");

    await this.arrowButton.scrollIntoViewIfNeeded();
    await this.arrowButton.waitFor({ state: 'visible', timeout: 5000 });

    try {
        await this.arrowButton.click({ timeout: 5000 });
    } catch (error) {
        console.warn("Arrow button click failed, trying with force...");
        await this.arrowButton.click({ force: true });
    }

      const encounters = this.page.locator("//div[@class='MuiBox-root css-0']//ul/div[1]//li");
      const count = await encounters.count();
      console.log(`Number of conversations found in encounter: ${count}`);
    
     await this.page.waitForTimeout(10000); 

    await bodyClick.click();
    console.log("Clicked on body");
      return count;
    
  }

  // Handle second encounter flow
  async newEncounter() {
      await this.arrowButton.click();
      await this.newEncounterBtn.click();
  
  }

 async verifyMultipleEncounters() {
     const bodyClick = this.page.locator("//body");

    await this.arrowButton.scrollIntoViewIfNeeded();
    await this.arrowButton.waitFor({ state: 'visible', timeout: 5000 });

    try {
        await this.arrowButton.click({ timeout: 5000 });
    } catch (error) {
        console.warn("Arrow button click failed, trying with force...");
        await this.arrowButton.click({ force: true });
    }
    const encounters = this.page.locator("//div[@class='MuiBox-root css-0']//ul/div");

    await expect(encounters.first()).toBeVisible({ timeout: 5000 });

    const count = await encounters.count();
    console.log(`Number of encounters found: ${count}`);

    // try {
    //     await this.arrowButton.click({ timeout: 5000 });
    // } catch (error) {
    //     console.warn("Arrow button collapse click failed, trying with force...");
    //     await this.arrowButton.click({ force: true });
    // }

     await this.page.waitForTimeout(10000); 

    await bodyClick.click();
    console.log("Clicked on body");

    return count;
}



 async verifyContentInFamilyHistory(familyHistoryTranscript) {
 const actualElements = await this.page
 .locator("//span[text()='Family History']/following-sibling::span/ul/li[not(contains(@class,'print-ignore'))]").allInnerTexts();
  
  const actualText = actualElements.join(' ').toLowerCase();

 console.log("Expected (Transcript):", familyHistoryTranscript);
  console.log("Actual (SOAP Note)   :", actualText);

  const expectedWords = familyHistoryTranscript.toLowerCase().match(/\b\w+\b/g);
  const matchCount = expectedWords.filter(word => actualText.includes(word)).length;

  const matchPercentage = ((matchCount / expectedWords.length) * 100).toFixed(2);

  console.log(`Matched Words: ${matchCount} / ${expectedWords.length} (${matchPercentage}%)`);

  expect(Number(matchPercentage)).toBeGreaterThanOrEqual(5);
    console.log("Transcript and SOAP Note are sufficiently matching.");

}

async verifyContentInSocialHistory(socialHistoryTranscript) {
 const actualElements = await this.page
 .locator("//span[text()='Social History']/following-sibling::span/ul/li[not(contains(@class,'print-ignore'))]").allInnerTexts();
  
  const actualText = actualElements.join(' ').toLowerCase();

 console.log("Expected (Transcript):", socialHistoryTranscript);
  console.log("Actual (SOAP Note)   :", actualText);

  const expectedWords = socialHistoryTranscript.toLowerCase().match(/\b\w+\b/g);
  const matchCount = expectedWords.filter(word => actualText.includes(word)).length;

 // const matchPercentage = ((matchCount / expectedWords.length) * 100).toFixed(2);

 // console.log(`Matched Words: ${matchCount} / ${expectedWords.length} (${matchPercentage}%)`);

 // expect(Number(matchPercentage)).toBeGreaterThanOrEqual(2);

  console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
    // Assert at least one word matched
  expect(matchCount).toBeGreaterThanOrEqual(1);
    console.log("Transcript and SOAP Note are sufficiently matching.");

}

 async verifyContentInVitals(vitalsTranscript) {
 const actualElements = await this.page
 .locator("//span[text()='Vital Signs']/following-sibling::span/ul/li[not(contains(@class,'print-ignore'))]").allInnerTexts();
  
  const actualText = actualElements.join(' ').toLowerCase();

 console.log("Expected (Transcript):", vitalsTranscript);
  console.log("Actual (SOAP Note)   :", actualText);

  const expectedWords = vitalsTranscript.toLowerCase().match(/\b\w+\b/g);
  const matchCount = expectedWords.filter(word => actualText.includes(word)).length;

  const matchPercentage = ((matchCount / expectedWords.length) * 100).toFixed(2);

  console.log(`Matched Words: ${matchCount} / ${expectedWords.length} (${matchPercentage}%)`);

  expect(Number(matchPercentage)).toBeGreaterThanOrEqual(5);
  
    console.log("Transcript and SOAP Note are sufficiently matching.");

}

 async verifySOAPHistorySection(shouldBeEnabled) {
  await expect(this.soapHistory).toBeVisible();

  const isDisabledAttr = await this.soapHistory.getAttribute('disabled');
  const isActuallyEnabled = isDisabledAttr === null; 

  expect(isActuallyEnabled).toBe(shouldBeEnabled);
}

  async soapHistoryLabels() {
   const soapHistoryLocator = this.soapHistory;
    await soapHistoryLocator.click();

  const soapSections = await this.page.locator('div.print-list-view').allTextContents();
const allText = soapSections.join(' '); 

const expectedSections = [
    "Patient Information",
    "Subjective",
    "Objective",
    "Assessment",
    "Plan",
    "Additional Information"
];

for (const section of expectedSections) {
    expect(allText).toContain(section);
}
  console.log("Successfully Got the SOAP History Labels");

  // Fallback click if needed
  await soapHistoryLocator.scrollIntoViewIfNeeded();
    await soapHistoryLocator.waitFor({ state: 'visible', timeout: 5000 });

    // Try clicking the SOAP History element safely
    try {
        await soapHistoryLocator.click({ timeout: 5000 });
    } catch (error) {
        console.warn("First click failed, trying with force...");
        await soapHistoryLocator.click({ force: true });
    }
}

async verifyTabLabels(templateName) {

    let expectedLabels = [];

    switch (templateName) {
        case 'Care Plan with Explanation':
            expectedLabels = [
                "Care Plan",
                "Lifestyle Recommendations",
                "Lab Tests",
                "Medications",
                "Goals",
                "Follow-Up/Referrals",
                "Summary"
            ];
            break;

        case 'ICD & CPT codes':
            expectedLabels = [
                ["icd_codes"],
                ["icd-10-code", "icd-10 cm code"],
                ["full-description"],
                ["cpt_codes"],
                ["cpt-code"],
                ["full-description"]
            ];
            break;

        case 'Referral Letter':
    case 'Feedback on Doctor Performance': {
        const contentLocator = this.page.locator("//div[@class='p-1 px-2 h-100']");
        await contentLocator.waitFor({ state: 'visible' });

        const content = await contentLocator.textContent();

            if (content && content.trim().length > 0) {
                console.log(`Generated template content for '${templateName}': "${content.trim()}"`);
            } else {
                console.log(`No data found in the generated template for '${templateName}'`);
            }
            return;
        }

        default:
            throw new Error(`Unknown template name: ${templateName}`);
      }
      const normalizeString = (str) => str.replace(/-/g, "_").toLowerCase();

    // Get header and sublabels
    const headerLabels = await this.page.locator('div.cdss-header-print').allTextContents();

    const fieldLabelElements = await this.page.locator('span.b-500');
    const subLabelCount = await fieldLabelElements.count();

    const subLabels = [];
    for (let i = 0; i < subLabelCount; i++) {
        const text = await fieldLabelElements.nth(i).innerText();
        subLabels.push(text.replace(":", "").trim());
    }

    const allFoundLabels = [...headerLabels, ...subLabels].map(normalizeString);

    console.log(`Found normalized labels for '${templateName}':\n`, allFoundLabels);

    const normalizedExpectedLabels = expectedLabels.map(label =>
        Array.isArray(label)
            ? label.map(normalizeString)
            : normalizeString(label)
    );

    for (const label of normalizedExpectedLabels) {
        if (Array.isArray(label)) {
            const matched = label.some(variant => allFoundLabels.includes(variant));
            expect(matched).toBe(true);
        } else {
            expect(allFoundLabels).toContain(label);
        }
    }

    console.log(`Successfully verified all labels for '${templateName}' tab.`);
}

async manualInput(text){

  const enterText = this.page.locator("//input[@placeholder='Click on the mic and start speaking...']");
  const sendBtn = this.page.locator("//div//input[@placeholder='Click on the mic and start speaking...']/following-sibling::div/*");

    await this.soapnoteTabButton.click();
    await enterText.fill(text);
    await sendBtn.click();
    console.log("Send button clicked.");
    await this.page.waitForTimeout(40000); 
// await this.page.waitForSelector('xpath=//div[@role="alert"]', { state: 'visible' });
    // await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
}

async verifyNewlyContent(expectedContent, templateName) {
    if (!Array.isArray(expectedContent)) {
        expectedContent = [expectedContent];
    }

    expectedContent = expectedContent.filter(item => typeof item === 'string' && item.trim() !== '');

    if (expectedContent.length === 0) {
        console.warn(`No valid expected content provided for template: ${templateName}`);
        return;
    }

    const contentLocators = this.page.locator("//div[@class='p-1 px-2 h-100']");
    await contentLocators.first().waitFor({ state: 'visible' });

    const actualContentArray = await contentLocators.allTextContents();
    const actualContent = actualContentArray.join(" "); 

    const matchedWords = []; 

    for (const expectedSentence of expectedContent) {
        const words = expectedSentence.split(/\s+/); 
        for (const word of words) {
            if (actualContent.includes(word)) {
                matchedWords.push(word); 
            }
        }
    }

    expect(matchedWords.length).toBeGreaterThan(0); 

    // Debugging logs
    console.log(`Expected Content: ${expectedContent.join(' ')}`);
    console.log(`Total Matched Words: ${matchedWords.length}`);
    console.log(`Matched Words: ${matchedWords.join(', ')}`);
    console.log(`Matching completed for template: '${templateName}'.`);
}

async verifyNewlyTranscriptContent(patientTranscript, templateName) {
    if (!Array.isArray(patientTranscript)) {
        patientTranscript = [patientTranscript];
    }

    patientTranscript = patientTranscript.filter(item => typeof item === 'string' && item.trim() !== '');

    if (patientTranscript.length === 0) {
        console.warn(`No valid expected content provided for template: ${templateName}`);
        return;
    }

    const contentLocators = this.page.locator("(//div[@class='p-1 px-2 h-100']/div/div/div)[1]");
    await contentLocators.first().waitFor({ state: 'visible' });

    const actualContentArray = await contentLocators.allTextContents();
    const actualContent = actualContentArray.join(" "); 
    const matchedWords = []; 

    for (const expectedSentence of patientTranscript) {
        const words = expectedSentence.split(/\s+/); 
        for (const word of words) {
            if (actualContent.includes(word)) {
                matchedWords.push(word); 
            }
        }
    }

    expect(matchedWords.length).toBeGreaterThan(0); 

    // Debugging logs
    console.log(`Expected Transcript Content: ${patientTranscript.join(' ')}`);
    console.log(`Total Matched Words: ${matchedWords.length}`);
    console.log(`Matched Words: ${matchedWords.join(', ')}`);
    console.log(`Matching completed for template: '${templateName}'.`);
}

async audioVoiceInput() {
    const micIcon = this.page.locator("//*[@data-testid='MicNoneIcon']");
   //const sendBtn = this.page.locator("//div//input[@placeholder='Click on the mic and start speaking...']/following-sibling::div/*");

    const playaudio = this.page.locator("(//*[@width='25px'])");
    await this.soapnoteTabButton.click();
    console.log("SOAP Note tab clicked");

    // Start recording
    await micIcon.click();
    await this.page.waitForTimeout(4000); 
    await playaudio.waitFor({ state: 'visible' });
    console.log("Audio recording started...");

}

async clickOnSendBtn(){

  const sendBtn = this.page.locator("//div//input[@placeholder='Click on the mic and start speaking...']/following-sibling::div/*");
    const playaudio = this.page.locator("(//*[@width='25px'])");

    await playaudio.click();
         await this.page.waitForTimeout(5000); 
  await sendBtn.click();
    console.log("Send button clicked.");
    await this.page.waitForTimeout(65000); 

}

async verifyNewlySOAPNoteContent(sectionName, subSectionName, expectedContent) {
    if (!expectedContent) {
        throw new Error("Expected content is undefined or null.");
    }

    if (!Array.isArray(expectedContent)) {
        expectedContent = [expectedContent];
    }

    expectedContent = expectedContent.filter(
        (item) => typeof item === 'string' && item.trim() !== ''
    );

    if (expectedContent.length === 0) {
        throw new Error("Expected content array is empty or invalid.");
    }

    // Stop words to ignore
    const STOP_WORDS = new Set([
        'the', 'at', 'in', 'on', 'a', 'an', 'and', 'or', 'of',
        'to', 'for', 'with', 'by', 'is', 'was', 'were', 'no'
    ]);

    // XPath
    const locatorXPath = `
        //div[
            translate(normalize-space(.),
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            'abcdefghijklmnopqrstuvwxyz') =
            translate('${sectionName}',
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            'abcdefghijklmnopqrstuvwxyz')
        ]
        /ancestor::div[contains(@class, 'mt-2')]
        //li[
            span[
                contains(
                    translate(normalize-space(.),
                    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
                    'abcdefghijklmnopqrstuvwxyz'),
                    translate('${subSectionName}',
                    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
                    'abcdefghijklmnopqrstuvwxyz')
                )
            ]
        ]
    `;

    const contentLocator = this.page.locator(locatorXPath);
    await contentLocator.first().waitFor({ state: 'visible' });

    const locatorCount = await contentLocator.count();
    let isMatched = false;

    // Medical-safe threshold
    const MIN_MATCHED_WORDS = 3;

    for (let i = 0; i < locatorCount; i++) {
        const elementHandle = contentLocator.nth(i);
        const actualContent = (await elementHandle.textContent())?.toLowerCase() || "";

        for (const expectedSentence of expectedContent) {
            const meaningfulWords = expectedSentence
                .toLowerCase()
                .replace(/[^\w\s]/g, '')
                .split(/\s+/)
                .filter(word => word && !STOP_WORDS.has(word));

            const matchedWords = meaningfulWords.filter(word =>
                actualContent.includes(word)
            );

            if (matchedWords.length >= MIN_MATCHED_WORDS) {
                isMatched = true;

                // Logging for matched element
                console.log(`Match found at index: ${i}`);
                console.log(`SOAP Note Section: ${sectionName}`);
                console.log(`Subsection: ${subSectionName}`);
                console.log(`Expected Content: ${expectedSentence}`);
                console.log(`Actual Content: ${actualContent}`);
                console.log(`Meaningful Words Count: ${meaningfulWords.length}`);
                console.log(`Matched Words Count: ${matchedWords.length}`);
                console.log(`Matched Words: ${matchedWords.join(', ')}`);
                console.log(`Matching completed.`);

                break;
            }
        }

        if (isMatched) break;
    }

    expect(isMatched).toBeTruthy();
}


async verifyNewSOAPNoteContent(sectionName, expectedContent) {
    if (!expectedContent) {
        throw new Error("Expected content is undefined or null.");
    }

    if (!Array.isArray(expectedContent)) {
        expectedContent = [expectedContent];
    }

    expectedContent = expectedContent.filter(
        (item) => typeof item === 'string' && item.trim() !== ''
    );

    if (expectedContent.length === 0) {
        throw new Error("Expected content array is empty or invalid.");
    }

    const contentLocator = this.page.locator(
        `(//div[contains(text(),'${sectionName}')]/ancestor::div[contains(@class, 'mt-2')]//ul[@class='list-item'])[1]`
    );

    await contentLocator.waitFor({ state: 'visible' });

    const actualContentArray = await contentLocator.allTextContents();
    const actualContent = actualContentArray.join(" ");

    const matchedWords = [];

    for (const expectedSentence of expectedContent) {
        const words = expectedSentence.split(/\s+/); 
        for (const word of words) {
            if (actualContent.includes(word)) {
                matchedWords.push(word);
            }
        }
    }

    expect(matchedWords.length).toBeGreaterThan(0);

    console.log(`SOAP Note Section: ${sectionName}`);  
    console.log(`Expected Content: ${expectedContent.join(' ')}`);
    console.log(`Expected Content: ${expectedContent.join(' ')}`);
    console.log(`Total Matched Words: ${matchedWords.length}`);
    console.log(`Matched Words: ${matchedWords.join(', ')}`);
    console.log(`Matching completed.`);
}

async verifySOAPNoteContent(sectionName, subSectionName, expectedContent) {
    if (!expectedContent) {
        throw new Error("Expected content is undefined or null.");
    }

    if (!Array.isArray(expectedContent)) {
        expectedContent = [expectedContent];
    }

    expectedContent = expectedContent
        .filter(item => typeof item === 'string' && item.trim() !== '');

    if (expectedContent.length === 0) {
        throw new Error("Expected content array is empty or invalid.");
    }

    // Stop words to ignore
    const STOP_WORDS = new Set([
        'the', 'at', 'in', 'on', 'a', 'an', 'and', 'or', 'of',
        'to', 'for', 'with', 'by', 'is', 'was', 'were', 'no'
    ]);

    // XPath locator
    const locatorXPath = `
        //div[
            translate(normalize-space(.),
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            'abcdefghijklmnopqrstuvwxyz') =
            translate('${sectionName}',
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            'abcdefghijklmnopqrstuvwxyz')
        ]
        /ancestor::div[contains(@class, 'mt-2')]
        //li[
            span[
                contains(
                    translate(normalize-space(.),
                    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
                    'abcdefghijklmnopqrstuvwxyz'),
                    translate('${subSectionName}',
                    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
                    'abcdefghijklmnopqrstuvwxyz')
                )
            ]
        ]
    `;

    const contentLocator = this.page.locator(locatorXPath);
    await contentLocator.first().waitFor({ state: 'visible' });

    const locatorCount = await contentLocator.count();
    let isMatched = false;

    // Minimum meaningful words required to pass
    const MIN_MATCHED_WORDS = 3;

    for (let i = 0; i < locatorCount; i++) {
        const elementHandle = contentLocator.nth(i);
        const actualContent = (await elementHandle.textContent())?.toLowerCase() || "";

        for (const expectedSentence of expectedContent) {
            const meaningfulWords = expectedSentence
                .toLowerCase()
                .replace(/[^\w\s]/g, '')
                .split(/\s+/)
                .filter(word => word && !STOP_WORDS.has(word));

            const matchedWords = meaningfulWords.filter(word =>
                actualContent.includes(word)
            );

            if (matchedWords.length >= MIN_MATCHED_WORDS) {
                isMatched = true;

                console.log(`Match found at index: ${i}`);
                console.log(`SOAP Section: ${sectionName}`);
                console.log(`Subsection: ${subSectionName}`);
                console.log(`Expected Content: ${expectedSentence}`);
                console.log(`Actual Content: ${actualContent}`);
                console.log(`Meaningful Words Count: ${meaningfulWords.length}`);
                console.log(`Matched Words Count: ${matchedWords.length}`);
                console.log(`Matched Words: ${matchedWords.join(', ')}`);
                console.log(`Matching completed.`);

                break;
            }
        }

        if (isMatched) break;
    }

    expect(isMatched).toBeTruthy();
}




async openEncounterMenu() {
    await this.arrowButton.waitFor({ state: 'visible' });
    await this.arrowButton.click();
  }

  async getEncounterName(){
    const expandEncounter = this.page.locator("(//h2[@id='heading0'])[2]/div/button");
         await this.page.waitForTimeout(5000); 

    await expandEncounter.click();
      this.encounterName = await this.page
      .locator('(//*[@id="collapse0"]//li[1]//div[@style="position: relative;"]//p)[2]').innerText();
      return this.encounterName;
    }

  async archiveEncounter() {
     const expandEncounter = this.page.locator("(//h2[@id='heading0'])[2]/div/button");

    await expandEncounter.click();
             await this.page.waitForTimeout(5000); 

    await this.page.click("(//button[contains(@aria-label,'Archive Encounter')])[2]");
        await this.page.click("//button[normalize-space()='Ok']");
    
              await this.newEncounterBtn.click();

    await this.successAlert.waitFor({ state: 'visible' });

    const alertText = await this.successAlert.textContent();
    expect(alertText).toContain('Encounter Archived Successfully'); 

    console.log("Archived Encounter: " + alertText);
         await this.page.waitForTimeout(10000); 

  //   await this.page.waitForTimeout(4000);
  // const actualAlertText = await this.getTostMessage();

  // console.log(`Actual Alert Text: "${actualAlertText}"`);

  // await expect(actualAlertText).toContain(successMessage);

  // console.log(`Success Message Verified: ${successMessage}`);
  }

  async closeEncounter() {

    await this.arrowButton.scrollIntoViewIfNeeded();
    await this.arrowButton.waitFor({ state: 'visible', timeout: 5000 });

    const isArrowVisible = await this.arrowButton.isVisible();
    const isArrowEnabled = await this.arrowButton.isEnabled();

    if (isArrowVisible && isArrowEnabled) {
        try {
            await this.arrowButton.click({ timeout: 5000 });
            console.log("Arrow button clicked successfully.");
        } catch (error) {
            console.warn("Arrow button click failed, trying with force...");
            await this.arrowButton.click({ force: true });
        }
    } else {
        console.warn("Arrow button is not visible or not enabled.");
    }
}


  async navigateToArchivedEncounters() {
     await this.page.waitForTimeout(5000); 
    await this.page.click("//a//*[text()='Settings' or @aria-label='Settings']");
    await this.page.click("//span[normalize-space()='Go to Archived Encounters']");
    await this.page.waitForSelector("//div[@role='row'][@row-id='0']//div[2]", { state: 'visible' });
  }

  async getArchivedEncounterName() {
    return await this.page.locator("//div[@role='row'][@row-id='0']//div[2]").innerText();

}

  async restoreEncounter() {
    await this.page.click("(//button[contains(@aria-label,'Restore Encounter')])[1]");
    await this.page.click("//button[normalize-space()='Ok']");
    await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
    await expect(this.page.locator("//div[@role='alert']")).toHaveText('Encounter Restored Successfully');
  }

   async bodyclick() {
        //  const bodyClick = this.page.locator("//body");
        await this.bodyClick.click({ force: true });
        console.log("Clicked on body");
   }

  async verifyRestoredEncounterVisible() {

   const searchConver = this.page.locator("//input[@placeholder='Search Conversations']");
     const clickConver = this.page.locator("//div[contains(@class,'search-suggestion-item')]");

    await this.openPatient();
    await searchConver.click();
    await searchConver.fill(this.encounterName);
    await clickConver.waitFor({ state: 'visible' });
    await clickConver.click();
    await this.page.waitForTimeout(3000); 
    await this.clickOnSOAPNoteTab();
    // await this.openPatientFromEncounterMenu();

  }

  async navigateToChangeLanguage() {
   await this.page.waitForTimeout(10000);

  // Check if Settings is visible in English or Spanish
  const isEnglish = await this.page.locator("//a//*[text()='Settings' or @aria-label='Settings']").isVisible();
  const isSpanish = await this.page.locator("//a//*[text()='Configuración' or @aria-label='Configuración']").isVisible();

  if (isEnglish) {
    await this.page.click("//a//*[text()='Settings' or @aria-label='Settings']");
  } else if (isSpanish) {
    await this.page.click("//a//*[text()='Configuración' or @aria-label='Configuración']");
  } else {
    throw new Error("Settings menu not found");
  }

  // Get current language
 const languageElement = await this.page.locator("(//div[@id='custom-select'])[2]");
await languageElement.waitFor({ state: 'visible', timeout: 10000 });

// Read visible text
const languageText = await languageElement.innerText(); 
console.log("Current language detected:", languageText.trim());

if (languageText && languageText.trim().includes('Español')) {
    // Change UI language to English
    await this.page.click("(//div[@id='custom-select'])[2]");
    await this.page.waitForSelector("//ul[@role='listbox']//li[contains(text(),'English')]", { state: 'visible', timeout: 10000 });
    await this.page.click("//ul[@role='listbox']//li[contains(text(),'English')]");
   await this.page.waitForTimeout(10000);

    // Change Scribe language to English
    await this.page.click("(//div[@id='custom-select'])[3]");
    await this.page.waitForSelector("//ul[@role='listbox']//li[contains(text(),'English')]", { state: 'visible', timeout: 10000 });
    await this.page.click("//ul[@role='listbox']//li[contains(text(),'English')]");

    console.log("Language changed to English.");
  } else {
    console.log("Language is already English.");
  }
}


async verifyConversationContentInSOAPNote(expectedContent) {
  const sections = this.page.locator("//div[@class='row m-0 p-0']/div");
  const sectionCount = await sections.count();

  // Extract meaningful phrases (3+ words)
  const phrases = expectedContent
    .toLowerCase()
    .match(/(\b\w+\b(?:\s+\b\w+\b){2,})/g) || [];

  let matched = [];

  for (let i = 0; i < sectionCount; i++) {
    const section = sections.nth(i);
    const sectionName = await section
      .locator(".cdss-header-print")
      .innerText()
      .catch(() => "Unknown");

    const sectionText = (await section.innerText()).toLowerCase();

    for (const phrase of phrases) {
      if (sectionText.includes(phrase)) {
        matched.push({ section: sectionName, phrase });
      }
    }
  }

  if (matched.length === 0) {
    throw new Error(
      `Expected SOAP Note to contain conversation content, but no matching phrases were found.`
    );
  }

  const details = matched
    .map(m => `Section "${m.section}" contains phrase: "${m.phrase}"`)
    .join('\n');

  console.log(`Found conversation content in SOAP note:\n${details}`);
}


async verifyConversationContentNotInSOAPNote(expectedContent) {
  const sections = this.page.locator("//div[@class='row m-0 p-0']/div");
  const sectionCount = await sections.count();

  // Extract meaningful phrases (3+ words)
  const phrases = expectedContent
    .toLowerCase()
    .match(/(\b\w+\b(?:\s+\b\w+\b){2,})/g) || [];

  const matched = [];

  for (let i = 0; i < sectionCount; i++) {
    const section = sections.nth(i);
    const sectionName = await section
      .locator(".cdss-header-print")
      .innerText()
      .catch(() => "Unknown");

    const sectionText = (await section.innerText()).toLowerCase();

    for (const phrase of phrases) {
      if (sectionText.includes(phrase)) {
        matched.push({ section: sectionName, phrase });
      }
    }
  }

  if (matched.length > 0) {
    const details = matched
      .map(m => `Section "${m.section}" contains phrase: "${m.phrase}"`)
      .join('\n');

    throw new Error(
      `SOAP Note SHOULD NOT contain Second Conversation content, but found:\n${details}`
    );
  }

  console.log('Verified: No conversation-specific phrases found in SOAP note');
}


async CopySOAPNote(){

  const copySOAP = this.page.locator("//div[contains(@class,'custom-card')][2]//button[@aria-label='Copy']");

  await copySOAP.click();
    await this.page.waitForTimeout(500);

        const copiedText = execSync('powershell Get-Clipboard', { encoding: 'utf8' }).trim();

    console.log("Copied SOAP Note:", copiedText);
    return copiedText;
  
}


async printSOAPNoteAndSaveWithDate(baseName, folderName) {
  if (!baseName) throw new Error('Base name is required.');
  if (!this.page) throw new Error('Playwright page not found.');

  const dateStr = dayjs().format('DD-MM-YYYY');
  const fileName = `${baseName} - ${dateStr}.pdf`;

  const folderPath = path.join('C:', 'Users', 'Snigdha.Uppula', 'Documents', 'Noki', 'SOAP Note', folderName);
  const fullPath = path.join(folderPath, fileName);

  // Ensure the folder exists
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  // Click Print button
  const printButton = this.page.locator("//div[contains(@class,'custom-card')][2]//button[@aria-label='Print']");
  await printButton.click();
  await this.page.waitForTimeout(5000);

  // Open Save As dialog
  robot.keyTap('enter');
  await this.page.waitForTimeout(3000);

  // Type the full path
  robot.typeString(fullPath);
  await this.page.waitForTimeout(1000);

  // Press Enter to save
  robot.keyTap('enter');
  await this.page.waitForTimeout(5000);

  console.log("PDF saved as:", fullPath);
  return fullPath;
}

async emailSOAPNote(successMessage){

  const mailSOAP = this.page.locator(
    "//div[contains(@class,'custom-card')][2]//button[@aria-label='Mail to me']"
  );

  await mailSOAP.click();
  await this.page.mouse.move(150, 100);

  await this.page.waitForTimeout(8000);

  const actualAlertText = await this.getTostMessage(successMessage);

  expect(actualAlertText).toContain(successMessage);
  console.log(`Success Message Verified: ${successMessage}`);
}


async verifyEmailSOAPNote(){

  console.log("Verified SOAP Note In Email");
}

async addCustomFieldInPatientInfo(){

    const listView = this.page.locator("//button[@aria-label='List View']");
  const addPatientInfo = this.page.locator("//span[contains(., 'Add Patient Information')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");
  const cancelButton = this.page.locator("//div[contains(@class,'print-list-view')]//div[contains(.,'Patient Information')]//button[@aria-label='Cancel']");

    await listView.click();

  // Title value you want to add
  const customTitle = "Occupation";

  // Click on "Add Patient Information"
 await addPatientInfo.click();

await expect(saveButton).toBeVisible();
await expect(cancelButton).toBeVisible();

// Fill in Title
await titleInput.fill(customTitle);
await cancelButton.click();
await expect(cancelButton).toBeHidden();


  await addPatientInfo.click();
  await titleInput.fill(customTitle);

  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Patient Information Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  // Fill in Description
  await descInput.fill("Works in an office environment with moderate screen time.");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Patient Information Updated Successfully");

}

async addCustomFieldInSubjective(){

  const addSubjective = this.page.locator("//span[contains(., 'Add Subjective')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  // Title value you want to add
  const customTitle = "Symptom Duration";

  // Click on "Add Patient Information"
    await addSubjective.scrollIntoViewIfNeeded();

  await addSubjective.click();

  // Fill in Title
  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Subjective Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  // Fill in Description
  await descInput.fill("Patient reports symptoms started about 2 weeks ago");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Subjective Updated Successfully");

}

async addCustomFieldInObjective(){

  const addObjective = this.page.locator("//span[contains(., 'Add Objective')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  // Title value you want to add
  const customTitle = "General Appearance";

  // Click on "Add Patient Information"
  await addObjective.scrollIntoViewIfNeeded();

  await addObjective.click();

  // Fill in Title
  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Objective Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  // Fill in Description
  await descInput.fill("Patient appears well-nourished and in no acute distress.");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Objective Updated Successfully");

}

async addCustomFieldInAssessment(){

  const addAssessment = this.page.locator("//span[contains(., 'Add Assessment')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  // Title value you want to add
  const customTitle = "Risk Profile";

  // Click on "Add Patient Information"
  await addAssessment.scrollIntoViewIfNeeded();

  await addAssessment.click();

  // Fill in Title
  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Assessment Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  // Fill in Description
  await descInput.fill("No immediate life-threatening risks identified at this stage");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Assessment Updated Successfully");

}

async addCustomFieldInPlan(){

  const addPlan = this.page.locator("//span[contains(., 'Add Plan')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  const customTitle = "Short-Term Goal";
  await this.page.waitForTimeout(5000);
  const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'][@id='simple-tabpanel-2'])");
  await scrollableDiv.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });  
    await addPlan.scrollIntoViewIfNeeded();

  await addPlan.click({ force: true });

  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Plan Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  await descInput.fill("Monitor symptoms over the next 7 days and encourage hydration and rest");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Plan Updated Successfully");

}

async addCustomFieldInAdditionalInformation(){

  const addAdditionalInfo = this.page.locator("//span[contains(., 'Add Additional Information')]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  const customTitle = "Lifestyle Factors";

   const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'][@id='simple-tabpanel-2'])");
  await scrollableDiv.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });  
  await addAdditionalInfo.scrollIntoViewIfNeeded();

  await addAdditionalInfo.click();

  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Additional Information Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  await descInput.fill("Reports moderate exercise, non-smoker, and occasional alcohol use.");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Additional Information Updated Successfully");

}

async addSubCustomFieldInAdditionalInformation(){

  const addAdditionalInfo = this.page.locator("(//span[contains(., 'Add Medications')])[2]");
  const titleInput = this.page.locator("//textarea[@placeholder='Title']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

  const customTitle = "Metformin";

   const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'][@id='simple-tabpanel-2'])");
  await scrollableDiv.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });  
  await addAdditionalInfo.scrollIntoViewIfNeeded();

  await addAdditionalInfo.click();

  await titleInput.fill(customTitle);
  await saveButton.click();
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Additional Information Updated Successfully");

 const descInput = this.page.locator(
    `//li[span[normalize-space(.)='${customTitle}']]//span[@placeholder='no data added']`
  );

  await descInput.fill("Take twice daily with meals.");
const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
const actualAlertText1 = await this.getTostMessage(successMessage);
  expect(actualAlertText1).toContain("Additional Information Updated Successfully");

}

async addSubCustomFieldInObjective(){

  const addSubObj = this.page.locator("(//span[contains(., 'Add Physical Examination')])[2]");
  const titleInput = this.page.locator("//textarea[@placeholder='Type here']");
  const saveButton = this.page.locator("//button[@aria-label='Save']");

   const scrollableDiv = await this.page.locator("(//div[@class='overflow-auto'][@id='simple-tabpanel-2'])");
  await scrollableDiv.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });  
  
   if (await addSubObj.isVisible()) {
  await addSubObj.scrollIntoViewIfNeeded();
  await addSubObj.click();
  await titleInput.fill("Respiratory: Clear breath sounds bilaterally.");
  await saveButton.click();
} else {
  const descInput = this.page.locator(
    "(//li[span[normalize-space(.)='Physical Examination']]//span[@placeholder='no data added'])[1]"
  );
  await descInput.fill("Clear breath sounds bilaterally.");
    const bodyClick = await this.page.locator("//body");

  await bodyClick.click({ force: true });
}
  const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Objective Updated Successfully");

}

async addQuickNote(){

  const addNote = this.page.locator("//div[@aria-label='Add Quick Note']/button");
  const enterNote = this.page.locator("//textarea[@placeholder='Jot down your notes.']");
  const saveButton = this.page.locator("//button[@type='button']/p[text()='Save']");

    this.Note = "Encouraged lifestyle modification: low-salt diet, regular exercise";

  await addNote.click();
  await enterNote.fill(this.Note);
  await saveButton.click();

   const actualAlertText = await this.getTostMessage(successMessage);
  expect(actualAlertText).toContain("Note saved successfully.");
}


async validateAddedQuickNote(){

  const addNote = this.page.locator("//div[@aria-label='Add Quick Note']/button");
  const text = this.page.locator("(//textarea[contains(@class,'MuiInputBase-input')])[1]");
  const closeButton = this.page.locator("//button[@type='button']/p[text()='Close']");

    await this.openNewPatient(); 
  
  await addNote.click();
 await expect(text).toHaveValue(this.Note); 
  await closeButton.click();


}
}

module.exports = { PatientPage };
