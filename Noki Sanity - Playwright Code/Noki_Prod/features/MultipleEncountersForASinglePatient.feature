Feature: Multiple Encounters for a Single Patient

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

Scenario: 15. Verify multiple conversations in the Transcript tab
    Then Verify multiple conversations in the Transcript tab

Scenario: 16. Extract Original  transcript
     Then Extract Original  transcript

Scenario: 17. Combine all extracted audio transcripts
     Then Combine all extracted audio transcripts

  Scenario: 18. Validate Audio transcript matches with Original transcript
     Then verify combined Audio transcript matches with Original transcript

  Scenario: 19. Verify multiple conversations in the Encounter
    Then Verify multiple conversations in the Encounter
    Then Close Browser

  Scenario: 20. Launch the browser 
    Given launch the browser with audio for the second encounter

  Scenario: 21. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
    Scenario: 22. Open the Newly Created patient 
    Then Search and Open the Created patient

  Scenario: 23. click on the second encounter
    Then Click on new encounter

  Scenario: 24. Check consent checkbox For Second encounter
    Then Check the consent checkbox

  Scenario: 25. Start conversation for Second encounter
    Then Start the conversation for New encounter
    Then Stop and verify context carry forward confirmation with Yes

  Scenario: 26. SOAP Note Generation For Second Encounter
    Then Verify SOAP note generated successfully

 Scenario: 27. Validate Second Conversation Content in SOAP Note
    Then Verify SOAP Note Content For "Second" Conversation

  Scenario: 28. Verify SOAP History Section 
    Then Verify SOAP History Section with value "true"
    Then Validate Section Lables in SOAP History
    Then Close Browser
    
  Scenario: 29. Launch the browser 
    Given launch the browser with audio for the third encounter

  Scenario: 30. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
    Scenario: 31. Open the Newly Created patient 
    Then Search and Open the Created patient

  Scenario: 32. click on the third encounter
    Then Click on new encounter

  Scenario: 33. Check consent checkbox For Third encounter
    Then Check the consent checkbox

  Scenario: 34. Start conversation for Third encounter
    Then Start the conversation for New encounter
    Then Stop and verify context carry forward confirmation with No

  Scenario: 35. SOAP Note Generation For Second Encounter
    Then Verify SOAP note generated successfully

  Scenario: 36. Validate Second Conversation Content Not Contain in SOAP Note
    Then Verify SOAP Note Does Not Contain Content For "Second" Conversation

  Scenario: 37. Verify SOAP History Section 
    Then Verify SOAP History Section with value "true"
    Then Validate Section Lables in SOAP History

  Scenario: 38. Verify multiple encounters in Patient
    Then Verify multiple encounters in Patient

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
    
  Scenario: 32. Open the Newly Created patient 
    Then Search and Open the Created patient

    Scenario: 33. Validate Soap Note by updating through Hey Noki Manual Instruction
  # # Day1 (Stomach pain / digestive issue)
    #  When SOAP Note through Hey Noki Manual Input Patient blood group is B positive (B+)." and Validate Success Message
    #  Then Verify "Patient Information" section "Blood Group"

# Day2 (Back pain)
    #  When SOAP Note through Hey Noki Manual Input "Patient is a non-smoker, avoids exposure to dust and smoke, works as a school teacher, and lives in an urban area with moderate air pollution." and Validate Success Message
    #  Then Verify "Subjective" section "Social History"

    #  When SOAP Note through Hey Noki Manual Input "History of childhood asthma with intermittent exacerbations; hospitalized once for asthma attack at age 15; no previous lung surgeries." and Validate Success Message
    #  Then Verify "Subjective" section "Past Medical History"

# # Day3 (Shortness of breath / mild asthma)
    #  When SOAP Note through Hey Noki Manual Input "Patient reports fatigue, dizziness, and shortness of breath on exertion for the past 2 months, gradually worsening despite adequate rest." and Validate Success Message
    #  Then Verify "Subjective" section "History of Present Illness"
  
    #  When SOAP Note through Hey Noki Manual Input "Mother has a history of anemia; father has type 2 diabetes mellitus." and Validate Success Message
    #  Then Verify "Subjective" section "Family History"

# # Day4 (Skin rash / itching)
    #  When SOAP Note through Hey Noki Manual Input "Blood pressure 132/84 mmHg, heart rate 74 bpm, respiratory rate 18 breaths per minute, temperature 98.6°F, oxygen saturation 98% on room air.turation 99% on room air." and Validate Success Message
    #  Then Verify "Objective" section "Vital Signs"

    #  When SOAP Note through Hey Noki Manual Input "Regular use of acetaminophen for knee pain and occasional topical diclofenac gel." and Validate Success Message
    #  Then Verify "Additional Information" section "Medications"

# # Day5 (Urinary problem / burning, frequency)
     When SOAP Note through Hey Noki Manual Input "Patient is allergic to penicillin and experiences hives when exposed to shellfish." and Validate Success Message
     Then Verify "Additional Information" section "Allergies"

     When SOAP Note through Hey Noki Manual Input "COVID-19 booster, annual influenza vaccine, and Tdap immunization are up to date." and Validate Success Message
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

# Day4
    # When Hey Noki Audio Voice Input and Validate Success Message
    # Then Validate for newly added content in "Subjective" section "History of Present Illness" in the SOAP Note
    # Then Validate for newly added content in "Subjective" section "Family History" in the SOAP Note

# # # Day5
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
#  #  Day1 (Stomach pain / digestive issue)
    # When Hey Noki Manual Input "In the Plan section add procedure as consultation with an endocrinology specialist is confirmed for diabetes management." and Validate Success Message

# #  Day2 (Back pain)
    # When Hey Noki Manual Input "In the Plan section add procedure as consultation with a pulmonology specialist is confirmed for asthma control optimization." and Validate Success Message

# #  Day3 (Shortness of breath / mild asthma)
    # When Hey Noki Manual Input "In the Plan section add procedure as consultation with a hematology specialist is confirmed for anemia evaluation and treatment." and Validate Success Message

# # Day4 (Skin rash / itching)
    #  When Hey Noki Manual Input "In the Plan section add procedure as consultation with an orthopedic specialist is confirmed for knee osteoarthritis management." and Validate Success Message

# # Day5 (Urinary problem / burning, frequency)
     When Hey Noki Manual Input "In the Plan section add procedure as consultation with a gastroenterology specialist is confirmed for GERD management." and Validate Success Message

    Then Regenerate the "Care Plan with Explanation" template
    Then Validate "Care Plan with Explanation" for newly added content 

    Scenario: 37. Regenerate Feedback on Doctor Performance
    When Regenerate the "Feedback on Doctor Performance" template

    Scenario: 38. Regenerate Referral Letter by updating through Hey Noki
    # # Day1 (Stomach pain / digestive issue)
    #  When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Anjali Mehta, Endocrinologist at Apex Diabetes and Hormone Center, for comprehensive evaluation and long-term management of type 2 diabetes mellitus, including medication optimization and lifestyle guidance." and Validate Success Message

# Day2 (Back pain)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Rohan Malhotra, Pulmonologist at BlueSky Respiratory Clinic, for detailed assessment and individualized management of bronchial asthma and prevention of recurrent exacerbations." and Validate Success Message

# # Day3 (Shortness of breath / mild asthma)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Pooja Iyer, Hematologist at CarePlus Medical Center, for thorough evaluation and targeted treatment of iron deficiency anemia and identification of underlying causes." and Validate Success Message

# # Day4 (Skin rash / itching)
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Sanjay Verma, Orthopedic Specialist at OrthoCare Joint Clinic, for comprehensive evaluation and personalized management of knee osteoarthritis, including pain control and mobility improvement." and Validate Success Message

# # Day5 (Urinary problem / burning, frequency)
    When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Nikhil Aggarwal, Gastroenterologist at Digestive Health Institute, for in-depth evaluation and long-term management of gastroesophageal reflux disease and associated symptoms." and Validate Success Message


    Then Regenerate the "Referral Letter" template
    Then Validate "Referral Letter" for newly added content 