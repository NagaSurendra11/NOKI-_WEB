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
    
  Scenario: 11. Open the Newly Craeted patient 
    Then Search and Open the Created patient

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
    
  Scenario: 17. Open the Newly Craeted patient 
    Then Search and Open the Created patient

  Scenario: 18. Start Third Conversation In First Encounter
    Then Start the third conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 19. SOAP Note Generation For Third Conversation
   Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully
   

# Scenario: 20. Validate SOAP Note Content For Third Conversation
#     Then Verify SOAP Note Content For "Third" Conversation

Scenario: 21. Verify multiple conversations in the Transcript tab
    Then Verify multiple conversations in the Transcript tab

# Scenario: 22. Extract Original  transcript
#      Then Extract Original  transcript

Scenario: 23. Combine all extracted audio transcripts
     Then Combine all extracted audio transcripts

  # Scenario: 24. Validate Audio transcript matches with Original transcript
  #    Then verify combined Audio transcript matches with Original transcript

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

    Scenario: 30. Regenerate ICD & CPT code by updating through Transcript Edit
    # When Edit patient transcript
    Then Regenerate the SOAP note
    Then Verify "Subjective" section
    Then Verify "Assessment" section
    Then Regenerate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" for newly added content

    Scenario: 31. Regenerate Care Plan by updating through Hey Noki
 #  Day1 (Stomach pain / digestive issue)
    # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a gastroenterology expert is confirmed." and Validate Success Message

# #  Day2 (Back pain)
    # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an orthopedic spine specialist is confirmed." and Validate Success Message

# #  Day3 (Shortness of breath / mild asthma)
    When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a pulmonology expert is confirmed." and Validate Success Message

# # Day4 (Skin rash / itching)
    #  When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a dermatology expert is confirmed." and Validate Success Message

# # Day5 (Urinary problem / burning, frequency)
    #  When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a urology specialist is confirmed." and Validate Success Message

    Then Regenerate the "Care Plan with Explanation" template
    Then Validate "Care Plan with Explanation" for newly added content 

    Scenario: 32. Regenerate Feedback on Doctor Performance
    When Regenerate the "Feedback on Doctor Performance" template

    Scenario: 33. Regenerate Referral Letter by updating through Hey Noki
    # Day1 (Stomach pain / digestive issue)
    #  When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Neha Kapoor, Gastroenterologist at City Care Digestive Institute, for comprehensive evaluation and personalized management of recurrent abdominal pain and indigestion." and Validate Success Message

# Day2 (Back pain)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Arjun Sethi, Spine and Orthopedic Specialist at Harmony Orthopedic Center, for detailed evaluation and customized treatment of chronic lower back pain." and Validate Success Message

# # Day3 (Shortness of breath / mild asthma)
    When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Kavita Sharma, Pulmonologist at Lakeside Respiratory Center, for thorough evaluation and individualized asthma management." and Validate Success Message

# # Day4 (Skin rash / itching)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Meera Nanda, Dermatologist at Lakeside Skin and Allergy Clinic, for in-depth evaluation and personalized management of recurrent skin rash and itching." and Validate Success Message

# # Day5 (Urinary problem / burning, frequency)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Rajeev Khanna, Urologist at Green Valley Medical Center, for comprehensive evaluation and management of urinary discomfort and frequency." and Validate Success Message

    Then Regenerate the "Referral Letter" template
    Then Validate "Referral Letter" for newly added content 

        Then Close Browser

    Scenario: 34. Launch the Fourth browser 
    Given launch the browser with audio for the Hey Noki Audio

  Scenario: 35. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 36. Open the Newly Created patient 
    Then Search and Open the Created patient

    Scenario: 37. Validate Soap Note by updating through Hey Noki Manual Instruction
  # # Day1 (Stomach pain / digestive issue)
    #  When SOAP Note through Hey Noki Manual Input "Add the patient’s blood group (O+) to the patient information section." and Validate Success Message
    #  Then Verify "Patient Information" section "Blood Group"

# Day2 (Back pain)
    #  When SOAP Note through Hey Noki Manual Input "Under the Subjective section, in the Social History, add that the patient is a non-smoker, drinks alcohol socially, and works as a software engineer, spending long hours sitting." and Validate Success Message
    #  Then Verify "Subjective" section "Social History"

    #  When SOAP Note through Hey Noki Manual Input "Under the Subjective section, in the Past Medical History, add Patient History of hypertension controlled with medication; underwent appendectomy at age 19; no prior spinal surgeries." and Validate Success Message
    #  Then Verify "Subjective" section "Past Medical History"

# # Day3 (Shortness of breath / mild asthma)
     When SOAP Note through Hey Noki Manual Input "Under the Subjective section, in the History of Present Illness, add that the Symptoms of shortness of breath began 7 days ago, worsened with physical activity, and have not improved with the rescue inhaler." and Validate Success Message
     Then Verify "Subjective" section "History of Present Illness"
  
     When SOAP Note through Hey Noki Manual Input "Under the Subjective section, in the Family History, add that the Father has hypertension; mother has a history of asthma." and Validate Success Message
     Then Verify "Subjective" section "Family History"

# # Day4 (Skin rash / itching)
    #  When SOAP Note through Hey Noki Manual Input "Under the Objective section, in the Vital Signs, add that the Blood pressure 128/82 mmHg, heart rate 78 bpm, respiratory rate 16 breaths per minute, temperature 98.4°F, oxygen saturation 99% on room air." and Validate Success Message
    #  Then Verify "Objective" section "Vital Signs"

    #  When SOAP Note through Hey Noki Manual Input "Under the Additional Information section, in the Medications, add that the Occasional use of topical hydrocortisone cream for skin rash." and Validate Success Message
    #  Then Verify "Additional Information" section "Medications"

# # Day5 (Urinary problem / burning, frequency)
    #  When SOAP Note through Hey Noki Manual Input "Under the Additional Information section, in the Allergies, add that the Allergic to penicillin and shellfish." and Validate Success Message
    #  Then Verify "Additional Information" section "Allergies"

    #  When SOAP Note through Hey Noki Manual Input "Under the Additional Information section, in the Immunizations, add that the COVID-19, influenza, and Tdap vaccinations are up to date." and Validate Success Message
    #  Then Verify "Additional Information" section "Immunizations"


   Scenario: 38. Validate Soap Note by updating through Hey Noki Voice Input

# # Day1

    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Additional Information" section "Allergies" in the SOAP Note
    #  Then Validate for newly added content in "Additional Information" section "Immunizations" in the SOAP Note

# # Day2
    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Objective" section "Vital Signs" in the SOAP Note
    #  Then Validate for newly added content in "Additional Information" section "Medications" in the SOAP Note



 # Day3
     When Hey Noki Audio Voice Input and Validate Success Message
     Then Validate for newly added content in "Subjective" section "Social History" in the SOAP Note
     Then Validate for newly added content in "Subjective" section "Past Medical History" in the SOAP Note

# Day4
    # When Hey Noki Audio Voice Input and Validate Success Message
    # Then Validate for newly added content in "Subjective" section "History of Present Illness" in the SOAP Note
    # Then Validate for newly added content in "Subjective" section "Family History" in the SOAP Note

# # # Day5
    # When Hey Noki Audio Voice Input and Validate Success Message
    # Then Validate for newly added content in "Patient Information" section "Blood Group" in the SOAP Note
    

 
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
    Then Verify Translate Options As "English, French"
    Then Translate the SOAP note from "Spanish" to "English"
    Then Validate Translated "English" SOAP Note Headers


  Scenario: 42. Translate SOAP note from English to French and verify translations
    Then Verify Translate button is enable or not
    Then Verify Translate Options As "Spanish, French"
    Then Translate the SOAP note from "English" to "French"
    Then Validate Translated "French" SOAP Note Headers

  Scenario: 43. Translate SOAP note from French to English and verify translations
    Then Verify Translate Options As "English, Spanish"
    Then Translate the SOAP note from "French" to "English"
    Then Validate Translated "English" SOAP Note Headers

Scenario: 44. Finalize the Encounter
    Then Verify Encounter Finalized With Grey Out

Scenario: 45. Email SOAP Note

Then Email SOAP Note
Then Validate SOAP Note in Email

# Scenario: 46. Print SOAP Note and save with current date
#   Then Print the SOAP Note and save "English_SOAPNote_Prod_Sanity" in the "English" folder
#   And The printed SOAP file should exist in the "English" folder

Scenario: 47. Copy SOAP Note

Then Copy SOAP Note
Then Write the SOAP content into a file and open Notepad in folder "English"
Then Content in the file from folder "English" should match the copied SOAP