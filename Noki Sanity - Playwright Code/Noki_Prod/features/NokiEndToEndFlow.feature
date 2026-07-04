Feature: Noki End to End flow

Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials

  Scenario: 3. Ensure application is in English and navigate to Patient page
  Then Change to English if the current language is Spanish
  Then Navigate to the Patient page

  Scenario: 4. Create new patient and validate success message
    Then Create a new patient
    Then Verify patient creation success message
    # Then Open the patient

  Scenario: 5. Check consent checkbox
    Then Check the consent checkbox

  Scenario: 6. Start the first conversation
    Then Start the first conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 7. Generate the SOAP Note and validate success message
  Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully

  Scenario: 8. Validate SOAP Note Section Lables
    Then Validate SOAP note Section Lables
     Then Close Browser

   Scenario: 9. Launch the second browser 
    Given launch the browser with audio for the second conversation

  Scenario: 10. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 11. Open the existing patient 
    Then Open the existing patient

  Scenario: 12. Start Second Conversation In First Encounter
    Then Start the second conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 13. SOAP Note Generation For Second Conversation
    Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully

  Scenario: 14. Validate SOAP Note Content For Second Conversation
    Then Verify SOAP Note Content For "Second" Conversation
    Then Close Browser

   Scenario: 15. Launch the Third browser 
    Given launch the browser with audio for the third conversation

  Scenario: 16. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 17. Open the existing patient 
    Then Open the existing patient

  Scenario: 18. Start Third Conversation In First Encounter
    Then Start the third conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 19. SOAP Note Generation For Third Conversation
   Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully
   

Scenario: 20. Validate SOAP Note Content For Third Conversation
    Then Verify SOAP Note Content For "Third" Conversation

Scenario: 21. Verify multiple conversations in the Transcript tab
    Then Verify multiple conversations in the Transcript tab

Scenario: 22. Extract Original  transcript
     Then Extract Original  transcript

Scenario: 23. Combine all extracted audio transcripts
     Then Combine all extracted audio transcripts

  Scenario: 24. Validate Audio transcript matches with Original transcript
     Then verify combined Audio transcript matches with Original transcript

  Scenario: 25. Verify multiple conversations in the Encounter
    Then Verify multiple conversations in the Encounter

    Scenario: 26. Generate ICD & CPT codes Template
    When Generate the "ICD & CPT codes" Template
    Then Validate "ICD & CPT codes" Tab
    Then Validate "ICD & CPT codes" Labels

    Scenario: 27. Generate Care Plan with Explanation Template
    When Generate the "Care Plan with Explanation" Template
    Then Validate "Care Plan with Explanation" Tab
    Then Validate "Care Plan with Explanation" Labels

    Scenario: 28. Generate Feedback on Doctor Performance Template
    When Generate the "Feedback on Doctor Performance" Template
    Then Validate "Feedback on Doctor Performance" Tab
    Then Validate "Feedback on Doctor Performance" Labels

    Scenario: 29. Generate Referral Letter Template
    When Generate the "Referral Letter" Template
    Then Validate "Referral Letter" Tab
    Then Validate "Referral Letter" Labels
        Then Close Browser

    Scenario: 30. Launch the Fourth browser 
    Given launch the browser with audio for the Hey Noki Audio

  Scenario: 31. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 32. Open the existing patient 
    Then Open the existing patient

    Scenario: 33. Validate Soap Note by updating through Hey Noki Manual Instruction
  # # Day1Ve
    #  When SOAP Note through Hey Noki Manual Input "Patient blood group is B+" and Validate Success Message
    #  Then Verify "Patient Information" section "Blood Group"

# Day2
    #  When SOAP Note through Hey Noki Manual Input "Patient is a non smoker, drinks alcohol socially, and works as a software engineer." and Validate Success Message
    #  Then Verify "Subjective" section "Social History"

    #  When SOAP Note through Hey Noki Manual Input "History of hypertension and hyperlipidemia; appendectomy at age 19." and Validate Success Message
    #  Then Verify "Subjective" section "Past Medical History"

# # Day3
    #  When SOAP Note through Hey Noki Manual Input "Symptoms began 7 days ago, worsened with activity, and have not improved with OTC medications." and Validate Success Message
    #  Then Verify "Subjective" section "History of Present Illness"
  
    #  When SOAP Note through Hey Noki Manual Input "Father had hypertension and died of MI; mother has type 2 diabetes." and Validate Success Message
    #  Then Verify "Subjective" section "Family History"

# # Day4
    #  When SOAP Note through Hey Noki Manual Input "blood pressure 142/88 mmHg, heart rate 84 bpm, respiratory rate 16 breaths per minute, temperature 98.6°F, and oxygen saturation 98% on room air." and Validate Success Message
    #  Then Verify "Objective" section "Vital Signs"

    #   When SOAP Note through Hey Noki Manual Input "Occasional ibuprofen for headaches" and Validate Success Message
    #  Then Verify "Additional Information" section "Medications"

# # Day5
     When SOAP Note through Hey Noki Manual Input "Allergic to sulfa drugs and peanuts" and Validate Success Message
     Then Verify "Additional Information" section "Allergies"

      When SOAP Note through Hey Noki Manual Input "COVID-19, influenza, and Tdap vaccinations are up to date." and Validate Success Message
     Then Verify "Additional Information" section "Immunizations"

   Scenario: 34. Validate Soap Note by updating through Hey Noki Voice Input

# # Day1

    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Additional Information" section "Medications" in the SOAP Note
    #  Then Validate for newly added content in "Additional Information" section "Allergies" in the SOAP Note
    #  Then Validate for newly added content in "Additional Information" section "Immunizations" in the SOAP Note

# # Day2
    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Objective" section "Vital Signs" in the SOAP Note

# Day3
    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Subjective" section "Social History" in the SOAP Note
    #  Then Validate for newly added content in "Subjective" section "Past Medical History" in the SOAP Note

# # Day4
    # When Hey Noki Audio Voice Input and Validate Success Message
    # Then Validate for newly added content in "Subjective" section "History of Present Illness" in the SOAP Note
    # Then Validate for newly added content in "Subjective" section "Family History" in the SOAP Note

# # Day5
    When Hey Noki Audio Voice Input and Validate Success Message
    Then Validate for newly added content in "Patient Information" section "Blood Group" in the SOAP Note
    

    Scenario: 35. Regenerate ICD & CPT code by updating through Transcript Edit
    When Edit patient transcript
    Then Regenerate the SOAP note
    Then Verify "Subjective" section
    Then Verify "Assessment" section
    Then Regenerate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" for newly added content 

    Scenario: 36. Regenerate Care Plan by updating through Hey Noki
  #  #  Day1
    # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a cardiology expert is confirmed." and Validate Success Message
  # #  Day2
    # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an orthopedic specialist is confirmed." and Validate Success Message
  # #  Day3
      # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a neurology expert is confirmed." and Validate Success Message
 # # Day4
    #  When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a neurology expert is confirmed." and Validate Success Message
 # # Day5 
     When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an internal medicine specialist is confirmed." and Validate Success Message

    # Then Regenerate the "Care Plan with Explanation" template
    # Then Validate "Care Plan with Explanation" for newly added content 

    Scenario: 37. Regenerate Feedback on Doctor Performance
    When Regenerate the "Feedback on Doctor Performance" template

    Scenario: 38. Regenerate Referral Letter by updating through Hey Noki
    # # Day1
    #  When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Anil Mehta, Cardiologist at City Heart Institute, for comprehensive evaluation and personalized management of chest pain." and Validate Success Message
    # # Day2
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Ritu Malhotra, Shoulder and Upper Limb Specialist at Harmony Orthopedic Center, for detailed evaluation and customized treatment of frozen shoulder." and Validate Success Message
    # # Day3
      # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Kavita Sharma, Stroke and Neurovascular Specialist at Lakeside Medical Center, for thorough evaluation and individualized post-stroke management." and Validate Success Message
    # # Day4
      # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Nikhil, Headache and Nerve Disorder Specialist at Lakeside Medical Center, for in-depth evaluation and personalized migraine management." and Validate Success Message
    # # Day5
      When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Rajeev Khanna, Internal Medicine Specialist at Green Valley Medical Center, for comprehensive evaluation and management of recurrent high fever." and Validate Success Message

    Then Regenerate the "Referral Letter" template
    Then Validate "Referral Letter" for newly added content 

Scenario: 39. Archive and restore an encounter successfully
    When Open the encounter menu
    Then Get the encounter name
    Then Archive the encounter
    Then Navigate to archived encounters
    Then Archived encounter name should match the original
    When Restore the encounter
    Then Validate the Restored Encounter
    
    Scenario: 40. Translate SOAP note from English to Spanish and verify translations
    Then Verify Translate button is enable or not
    Then Verify Translate Options As "Spanish, French"
    Then Translate the SOAP note from "English" to "Spanish"
    Then Validate Translated "Spanish" SOAP Note Headers

  Scenario: 41. Translate SOAP note from Spanish to English and verify translations
    Then Verify Translate Options As "English"
    Then Translate the SOAP note from "Spanish" to "English"
    Then Validate Translated "English" SOAP Note Headers


  Scenario: 42. Translate SOAP note from English to French and verify translations
    Then Verify Translate button is enable or not
    Then Verify Translate Options As "Spanish, French"
    Then Translate the SOAP note from "English" to "French"
    Then Validate Translated "French" SOAP Note Headers

  Scenario: 43. Translate SOAP note from French to English and verify translations
    Then Verify Translate Options As "English"
    Then Translate the SOAP note from "French" to "English"
    Then Validate Translated "English" SOAP Note Headers

Scenario: 44. Finalize the Encounter
    Then Verify Encounter Finalized With Grey Out

Scenario: 45. Email SOAP Note

Then Email SOAP Note
Then Validate SOAP Note in Email

Scenario: 46. Print SOAP Note and save with current date
  Then Print the SOAP Note and save "English_SOAPNote_Prod_Sanity" in the "English" folder
  And The printed SOAP file should exist in the "English" folder

Scenario: 47. Copy SOAP Note

Then Copy SOAP Note
Then Write the SOAP content into a file and open Notepad in folder "English"
Then Content in the file from folder "English" should match the copied SOAP