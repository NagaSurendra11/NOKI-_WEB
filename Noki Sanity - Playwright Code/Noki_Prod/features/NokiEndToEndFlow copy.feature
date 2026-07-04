Feature: Noki End to End flow

Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials

  Scenario: 3. Navigate to Patient's Module
    Then Navigate to the Patient page

  Scenario: 4. Create new patient and validate success message
    Then Create a new patient
    Then Verify patient creation success message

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
    # Then Verify SOAP Note Content In Vitals Under Objective Section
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

    Scenario: 26 Generate ICD & CPT codes Quick Templates
    When Generate the "ICD & CPT codes" Template
    Then Validate "ICD & CPT codes" Tab
    Then Validate "ICD & CPT codes" Labels

    Scenario: 27 Generate Care Plan with Explanation Quick Templates
    When Generate the "Care Plan with Explanation" Template
    Then Validate "Care Plan with Explanation" Tab
    Then Validate "Care Plan with Explanation" Labels

    Scenario: 28 Generate Feedback on Doctor Performance Quick Templates
    When Generate the "Feedback on Doctor Performance" Template
    Then Validate "Feedback on Doctor Performance" Tab
    Then Validate "Feedback on Doctor Performance" Labels

    Scenario: 29 Generate Referral Letter Quick Templates
    When Generate the "Referral Letter" Template
    Then Validate "Referral Letter" Tab
    Then Validate "Referral Letter" Labels

    Scenario: 30 Regenerate ICD & CPT codes Quick Templates
    When Edit patient transcript
    Then Regenerate the SOAP note
    Then Verify "Subjective" section
    Then Verify "Assessment" section
 

    # # When Hey Noki Voice Input "In Diagnosis add Recurrent migraine headache without sensory disturbances" and Validate Success Message
    Then Regenerate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" for newly added content 

    Scenario: 31 Regenerate Care Plan with Explanation Quick Templates
    When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an orthopedic shoulder specialist is confirmed." and Validate Success Message
    Then Regenerate the "Care Plan with Explanation" template
    Then Validate "Care Plan with Explanation" for newly added content 

    Scenario: 32 Regenerate Feedback on Doctor Performance Quick Templates
    When Regenerate the "Feedback on Doctor Performance" template

    Scenario: 33. Regenerate Referral Letter Quick Templates
    When Hey Noki Manual Input "In Additional Information add The patient is also being referred to Dr. Anjali Deshmukh at Riverbank Specialty Center for evaluation of upper limb paresthesia and possible neuropathic involvement." and Validate Success Message
    Then Regenerate the "Referral Letter" template
    Then Validate "Referral Letter" for newly added content 

  Then Close Browser

   Scenario: 34. Launch the Fourth browser 
    Given launch the browser with audio for the Hey Noki Audio

  Scenario: 35. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 36. Open the existing patient 
    Then Open the existing patient

   Scenario: 37. Hey Noki Auido Voice Input

   When Hey Noki Audio Voice Input and Validate Success Message
  #  Then Validate for newly added content 4 In SOAP Note 
  #  Then Validate for newly added content 5 In SOAP Note
   Then Validate for newly added content in "Additional Information" section of the SOAP Note

Scenario: 38. Archive and restore an encounter successfully
    When Open the encounter menu
    Then Get the encounter name
    Then Archive the encounter
    Then Navigate to archived encounters
    Then Archived encounter name should match the original
    When Restore the encounter
    Then Validate the Restored Encounter
    
Scenario: 39. Finalize the Encounter
    Then Verify Encounter Finalized With Grey Out



