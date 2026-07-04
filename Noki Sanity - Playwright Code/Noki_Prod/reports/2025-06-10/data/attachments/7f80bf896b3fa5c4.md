# Test info

- Name: Regenerate SOAP Note With Edited Transcript
- Location: C:\Users\Snigdha.Uppula\Noki_Demo\tests\ND_03_SOAPNoteGeneration\RegenerateSOAPNoteWithEditedTranscript.spec.js:8:1

# Error details

```
Error: expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 1
Received:    0
    at C:\Users\Snigdha.Uppula\Noki_Demo\pages\PatientPage.js:785:24
```

# Page snapshot

```yaml
- img
- text: SOAP Note Regenerated Successfully
- button "close"
- progressbar "notification timer"
- button
- text: Patient Information
- list:
  - listitem: "Name : Snigdha"
  - listitem: "Age : 3 Years 7 Days"
  - listitem: "Gender : Female"
  - listitem: "Encounter Date : 05/27/2025"
- text: Subjective
- list:
  - listitem:
    - text: "Chief Complaint (CC) :"
    - list:
      - listitem: "Follow Up: Chest pain (05/27/2025), worsening over the past few days."
  - listitem:
    - text: "History of Present Illness (HPI) :"
    - list:
      - listitem: The patient reports experiencing chest pain for the past two weeks. The pain, described as tightness or pressure in the middle of the chest, sometimes radiates to the left arm and jaw. It initially occurred while walking up a flight of stairs, requiring rest due to intensity. The pain has worsened over the last few days and is exacerbated by physical activity and stress, and relieved by rest. Asthma is common on patient's paternal side. Patient had mild symptoms as a child but nothing serious recently.
  - listitem:
    - text: "Past Medical History (PMH) :"
    - list:
      - listitem: Hypertension
      - listitem: Hypercholesterolemia
      - listitem: Diabetes mellitus (diagnosed last year)
  - listitem:
    - text: "Social History :"
    - list
  - listitem:
    - text: "Family History :"
    - list:
      - listitem: Asthma (paternal side)
  - listitem:
    - text: "Review of Systems (ROS) :"
    - list:
      - listitem: "Cardiovascular: Chest pain radiating to left arm and jaw"
- text: Objective
- list:
  - listitem:
    - text: "Vital Signs :"
    - list:
      - listitem: "Blood Pressure: 120/80 mmHg"
      - listitem: "Heart Rate: 72 bpm"
  - listitem:
    - text: "General Appearance :"
    - list
  - listitem:
    - text: "Physical Examination :"
    - list
- text: Assessment
- list:
  - listitem:
    - text: "Diagnoses :"
    - list:
      - listitem:
        - text: "Primary Diagnosis:"
        - list:
          - listitem: "Diagnosis: Angina pectoris Justification: Chest pain with pressure-like or tightness quality radiating to the left arm and jaw, exacerbated by exertion and relieved by rest, suggests angina pectoris. The patient's history of hypertension, hypercholesterolemia, and diabetes mellitus further increases the risk of coronary artery disease."
        - text: "Secondary Diagnosis:"
        - list:
          - listitem: "Diagnosis: Hypertension Justification: Patient reports a history of hypertension."
          - listitem: "Diagnosis: Hypercholesterolemia Justification: Patient reports a history of hypercholesterolemia."
          - listitem: "Diagnosis: Diabetes Mellitus Justification: Patient reports being diagnosed with diabetes last year."
        - text: "Provisional Diagnosis:"
        - list
        - text: "Differential Diagnosis:"
        - list:
          - listitem: "Diagnosis: Myocardial infarction Justification: While angina is suspected, myocardial infarction must be ruled out due to the nature of the chest pain. Further investigation is needed."
          - listitem: "Diagnosis: Gastroesophageal reflux disease (GERD) Justification: GERD can sometimes mimic angina-like chest pain. This needs to be considered as a differential diagnosis."
        - text: "Deferred Diagnosis:"
        - list
  - listitem:
    - text: "Clinical Impression :"
    - list:
      - listitem: 3-year-old female with a history of hypertension, hypercholesterolemia, and diabetes presents with worsening chest pain radiating to the left arm and jaw, initially triggered by exertion. Differential diagnosis includes angina pectoris, myocardial infarction, and GERD. Patient is being referred to a pulmonologist for further evaluation of possible respiratory symptoms.
- text: Plan
- list:
  - listitem:
    - text: "Treatment Plan :"
    - list:
      - listitem: Paracetamol 500 milligrams for mild fever
  - listitem:
    - text: "Patient Education :"
    - list
  - listitem:
    - text: "Follow-Up :"
    - list
- text: Additional Information
- list:
  - listitem:
    - text: "Medications :"
    - list:
      - listitem: Lisinopril
      - listitem: Atorvastatin
      - listitem: Metformin
      - listitem: Paracetamol 500 milligrams
  - listitem:
    - text: "Allergies :"
    - list:
      - listitem: Penicillin
      - listitem: Peanuts
  - listitem:
    - text: "Immunizations :"
    - list
  - listitem:
    - text: "Referral :"
    - list:
      - listitem: "Name: no data added Speciality: Pulmonology Hospital: no data added"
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
          - button "Form Scales"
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
      - listitem: "Age : 3 Years 7 Days"
      - listitem: "Gender : Female"
      - listitem: "Encounter Date : 05/27/2025"
      - listitem: + Add Patient Information
    - text: Subjective
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem:
        - text: "Chief Complaint (CC) :"
        - list:
          - listitem: "Follow Up: Chest pain (05/27/2025), worsening over the past few days."
          - listitem: + Add Chief Complaint (CC)
      - listitem:
        - text: "History of Present Illness (HPI) :"
        - list:
          - listitem: The patient reports experiencing chest pain for the past two weeks. The pain, described as tightness or pressure in the middle of the chest, sometimes radiates to the left arm and jaw. It initially occurred while walking up a flight of stairs, requiring rest due to intensity. The pain has worsened over the last few days and is exacerbated by physical activity and stress, and relieved by rest. Asthma is common on patient's paternal side. Patient had mild symptoms as a child but nothing serious recently.
          - listitem: + Add History of Present Illness (HPI)
      - listitem:
        - text: "Past Medical History (PMH) :"
        - list:
          - listitem: Hypertension
          - listitem: Hypercholesterolemia
          - listitem: Diabetes mellitus (diagnosed last year)
          - listitem: + Add Past Medical History (PMH)
      - listitem:
        - text: "Social History :"
        - list:
          - listitem: + Add Social History
      - listitem:
        - text: "Family History :"
        - list:
          - listitem: Asthma (paternal side)
          - listitem: + Add Family History
      - listitem:
        - text: "Review of Systems (ROS) :"
        - list:
          - listitem: "Cardiovascular: Chest pain radiating to left arm and jaw"
          - listitem: + Add Review of Systems (ROS)
      - listitem: + Add Subjective
    - text: Objective
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem:
        - text: "Vital Signs :"
        - list:
          - listitem: "Blood Pressure: 120/80 mmHg"
          - listitem: "Heart Rate: 72 bpm"
          - listitem: + Add Vital Signs
      - listitem:
        - text: "General Appearance :"
        - list:
          - listitem: + Add General Appearance
      - listitem:
        - text: "Physical Examination :"
        - list:
          - listitem: + Add Physical Examination
      - listitem: + Add Objective
    - text: Assessment
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem:
        - text: "Diagnoses :"
        - list:
          - listitem:
            - text: "Primary Diagnosis:"
            - list:
              - listitem: "Diagnosis: Angina pectoris Justification: Chest pain with pressure-like or tightness quality radiating to the left arm and jaw, exacerbated by exertion and relieved by rest, suggests angina pectoris. The patient's history of hypertension, hypercholesterolemia, and diabetes mellitus further increases the risk of coronary artery disease."
              - listitem: + Add Primary Diagnosis
            - text: "Secondary Diagnosis:"
            - list:
              - listitem: "Diagnosis: Hypertension Justification: Patient reports a history of hypertension."
              - listitem: "Diagnosis: Hypercholesterolemia Justification: Patient reports a history of hypercholesterolemia."
              - listitem: "Diagnosis: Diabetes Mellitus Justification: Patient reports being diagnosed with diabetes last year."
              - listitem: + Add Secondary Diagnosis
            - text: "Provisional Diagnosis:"
            - list:
              - listitem: + Add Provisional Diagnosis
            - text: "Differential Diagnosis:"
            - list:
              - listitem: "Diagnosis: Myocardial infarction Justification: While angina is suspected, myocardial infarction must be ruled out due to the nature of the chest pain. Further investigation is needed."
              - listitem: "Diagnosis: Gastroesophageal reflux disease (GERD) Justification: GERD can sometimes mimic angina-like chest pain. This needs to be considered as a differential diagnosis."
              - listitem: + Add Differential Diagnosis
            - text: "Deferred Diagnosis:"
            - list:
              - listitem: + Add Deferred Diagnosis
          - listitem: + Add Diagnoses
      - listitem:
        - text: "Clinical Impression :"
        - list:
          - listitem: 3-year-old female with a history of hypertension, hypercholesterolemia, and diabetes presents with worsening chest pain radiating to the left arm and jaw, exacerbated by exertion and relieved by rest. Differential diagnoses include angina pectoris, myocardial infarction, and GERD. The patient is being referred to a pulmonologist for further evaluation of possible respiratory symptoms. The patient is currently taking Paracetamol 500 milligrams for mild fever and has a known peanut allergy.
          - listitem: + Add Clinical Impression
      - listitem: + Add Assessment
    - text: Plan
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem:
        - text: "Treatment Plan :"
        - list:
          - listitem: Paracetamol 500 milligrams for mild fever
          - listitem: + Add Treatment Plan
      - listitem:
        - text: "Patient Education :"
        - list:
          - listitem: + Add Patient Education
      - listitem:
        - text: "Follow-Up :"
        - list
      - listitem: + Add Plan
    - text: Additional Information
    - button "Copy"
    - button "Mail to me"
    - button "Print"
    - list:
      - listitem:
        - text: "Medications :"
        - list:
          - listitem: Lisinopril
          - listitem: Atorvastatin
          - listitem: Metformin
          - listitem: Paracetamol 500 milligrams
          - listitem: + Add Medications
      - listitem:
        - text: "Allergies :"
        - list:
          - listitem: Penicillin
          - listitem: Peanuts
          - listitem: + Add Allergies
      - listitem:
        - text: "Immunizations :"
        - list:
          - listitem: + Add Immunizations
      - listitem:
        - text: "Referral :"
        - list:
          - listitem: "Name: no data added Speciality: Pulmonology Hospital: no data added"
      - listitem: + Add Additional Information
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
  685 |
  686 | //     await allure.step('Actual and expected content is matched', async () => {
  687 |
  688 | //   const actualText = await this.page.locator("")
  689 |    
  690 | //   .innerText();
  691 | //   console.log("Expected:", editedTranscriptText);
  692 | //   console.log("Actual  :", actualText);
  693 | //  // expect(actualText.trim().toLowerCase()).toContain(editedTranscriptText.toLowerCase());
  694 |
  695 | //  // Split the edited text into words (remove punctuation)
  696 | //   const expectedWords = editedTranscriptText
  697 | //     .toLowerCase()
  698 | //     .match(/\b\w+\b/g);
  699 |
  700 | //   // Count how many of those words appear in the actual text
  701 | //   const matchCount = expectedWords.filter(word =>
  702 | //     actualText.toLowerCase().includes(word)
  703 | //   ).length;
  704 |
  705 | //   console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
  706 |
  707 | //   // Assert at least one word matched
  708 | //   expect(matchCount).toBeGreaterThanOrEqual(1);
  709 | //     });
  710 | // }
  711 |
  712 | // async verifyEditedContentInAdditionalInfo(sectionLabel, editedTranscriptText) {
  713 | //   await allure.step(`Verifying content for section: ${sectionLabel}`, async () => {
  714 |
  715 | //     const sectionXPath = `//li[span[@class='b-500' and text()='${sectionLabel}']]//ul/li[not(contains(@class, 'print-ignore'))]//span`;
  716 |
  717 | //     const actualText = await this.page.locator(`xpath=${sectionXPath}`).allInnerTexts();
  718 | //     const combinedActualText = actualText.join(' ').toLowerCase();
  719 |     
  720 | //     console.log("Expected:", editedTranscriptText);
  721 | //     console.log("Actual  :", combinedActualText);
  722 |
  723 | //     // Clean up and extract words from expected text
  724 | //     // const expectedWords = editedTranscriptText
  725 | //     //   .toLowerCase()
  726 | //     //   .match(/\b\w+\b/g) || [];
  727 |
  728 | //     // // Count matching words
  729 | //     // const matchCount = expectedWords.filter(word =>
  730 | //     //   combinedActualText.includes(word)
  731 | //     // ).length;
  732 |
  733 | //     // console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
  734 |
  735 | //      const expectedWords = editedTranscriptText.toLowerCase().match(/\b\w+\b/g);
  736 | //     const matchedWords = expectedWords.filter(word =>
  737 | //       actualText.toLowerCase().includes(word)
  738 | //     );
  739 | //     const matchCount = matchedWords.length;
  740 |
  741 | //     // Log to Allure
  742 | //     allure.attachment(' Expected Content', editedTranscriptText, 'text/plain');
  743 | //     allure.attachment(' Actual Extracted Text', actualText, 'text/plain');
  744 | //     allure.attachment('Matched Words', matchedWords.join(', '), 'text/plain');
  745 | //     allure.attachment('Match Summary', `Matched words: ${matchCount} / ${expectedWords.length}`, 'text/plain');
  746 |
  747 | //     // Optional console logs (useful for debugging locally)
  748 | //     console.log("Matched Words:", matchedWords);
  749 | //     console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
  750 | //     // Validate at least some content was matched
  751 | //     expect(matchCount).toBeGreaterThanOrEqual(1);
  752 | //   });
  753 | // }
  754 |
  755 | async verifyEditedContentInAdditionalInfo(sectionLabel, editedTranscriptText) {
  756 |   await allure.step(`Verifying content for section: ${sectionLabel}`, async () => {
  757 |     
  758 |     const sectionXPath = `//li[span[@class='b-500' and text()='${sectionLabel}']]//ul/li[not(contains(@class, 'print-ignore'))]//span`;
  759 |     
  760 |     const actualTextArray = await this.page.locator(`xpath=${sectionXPath}`).allInnerTexts();
  761 |     const combinedActualText = actualTextArray.join(' ').toLowerCase();
  762 |
  763 |     console.log("Expected:", editedTranscriptText);
  764 |     console.log("Actual  :", combinedActualText);
  765 |
  766 |     const expectedWords = editedTranscriptText
  767 |       ?.toLowerCase()
  768 |       .match(/\b\w+\b/g) || [];
  769 |
  770 |     const matchedWords = expectedWords.filter(word =>
  771 |       combinedActualText.includes(word)
  772 |     );
  773 |     const matchCount = matchedWords.length;
  774 |
  775 |     // Log to Allure
  776 |     await allure.attachment('Expected Content', editedTranscriptText, 'text/plain');
  777 |     await allure.attachment('Actual Extracted Text', combinedActualText, 'text/plain');
  778 |     await allure.attachment('Matched Words', matchedWords.join(', '), 'text/plain');
  779 |     await allure.attachment('Match Summary', `Matched words: ${matchCount} / ${expectedWords.length}`, 'text/plain');
  780 |
  781 |     // Optional: console logs for debugging
  782 |     console.log("Matched Words:", matchedWords);
  783 |     console.log(`Matched words: ${matchCount} / ${expectedWords.length}`);
  784 |
> 785 |     expect(matchCount).toBeGreaterThanOrEqual(1);
      |                        ^ Error: expect(received).toBeGreaterThanOrEqual(expected)
  786 |   });
  787 | }
  788 |
  789 |
  790 | async regenerateSOAPNote(successMessage){
  791 |
  792 |   await allure.step('Go to SOAP Note tab', async () => {
  793 |
  794 |     await this.page.click("//button//div[contains(text(),'SOAP Note')]");
  795 |
  796 |     });
  797 |
  798 |
  799 |       await allure.step('Click on the regenerate icon', async () => {
  800 |         await this.page.click("//div[@class='d-flex align-items-center gap-2']//div//*[name()='svg']");
  801 |       });
  802 |       await allure.step('Click on Yes to confirm regeneration', async () => {
  803 |         await this.yesBtn.click();
  804 |       });
  805 |   
  806 |       await allure.step('Wait for regeneration steps to complete', async () => {
  807 |         await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
  808 |         await this.page.waitForTimeout(6000);
  809 |       });
  810 |
  811 |       await allure.step('Wait for success alert to be visible', async () => {
  812 |         await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  813 |       });
  814 |
  815 |       await allure.step(`Verify success message: "${successMessage}"`, async () => {
  816 |         await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
  817 |     
  818 |       });
  819 |
  820 | }
  821 |
  822 |
  823 |   async verifyTranslateButtonState(isEnabled) {
  824 |   await allure.step('Check Translate button visibility', async () => {
  825 |     await expect(this.translateBtn).toBeVisible();
  826 |   });
  827 |
  828 |   await allure.step(`Verify Translate button is ${isEnabled ? 'enabled' : 'disabled'}`, async () => {
  829 |     const isDisabled = await this.translateBtn.getAttribute('disabled');
  830 |     if (isEnabled) {
  831 |       expect(isDisabled).toBeNull(); // Button should be enabled
  832 |     } else {
  833 |       expect(isDisabled).not.toBeNull(); // Button should be disabled
  834 |     }
  835 |   });
  836 | }
  837 |
  838 |
  839 |   async verifyTranslation(language, successMessage) {
  840 |   const languageOption = this.page.locator(`//span[normalize-space()='${language}']`);
  841 |
  842 |    await allure.step('Get original text before translation', async () => {
  843 |   const originalText = await this.page.locator(originalSelector).innerText();
  844 |   console.log("Original Text:", originalText);
  845 |
  846 |    });
  847 |
  848 |   await allure.step('Click on Translate Button', async () => {
  849 |     await this.translateBtn.click();
  850 |   });
  851 |
  852 |   await allure.step(`Select "${language}" Option`, async () => {
  853 |     await languageOption.click();
  854 |   });
  855 |
  856 |   await allure.step('Click on Yes to confirm translate', async () => {
  857 |     await this.yesBtn.click();
  858 |   });
  859 |
  860 |   await allure.step('Wait for Translating SOAP Note steps to complete', async () => {
  861 |     await this.page.waitForSelector("//p[text()='Step 1 of 1']", { state: 'visible' });
  862 |     await this.page.waitForTimeout(6000);
  863 |   });
  864 |
  865 |   await allure.step('Wait for success alert to be visible', async () => {
  866 |     await this.page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  867 |   });
  868 |
  869 |   await allure.step(`Verify success message: "${successMessage}"`, async () => {
  870 |     await expect(this.page.locator("//div[@role='alert']")).toHaveText(successMessage);
  871 |   });
  872 |
  873 |   // Get translated text after translation
  874 |   const translatedText = await this.page.locator(translatedSelector).innerText();
  875 |   console.log("Translated Text:", translatedText);
  876 |
  877 |   expect(translatedText.trim().toLowerCase()).not.toContain(originalText.trim().toLowerCase());
  878 | }
  879 |
  880 |
  881 | async verifyTranslatedPatientDetails(language, expectedDetails) {
  882 |   const labels = {
  883 |     english: {
  884 |       name: "Name",
  885 |       age: "Age",
```