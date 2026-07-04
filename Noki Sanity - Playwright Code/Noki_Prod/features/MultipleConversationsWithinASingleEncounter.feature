Feature: Multiple Conversations Within a Single Encounter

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
    Then Verify SOAP note generated successfully

  Scenario: 8. Validate SOAP Note Section Lables
    Then Validate SOAP note Section Lables

  Scenario: 9. Generate Quick Templates
    When Generate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" Section

    When Generate the "Care Plan with Explanation" template
    Then Validate "Care Plan with Explanation" Section

    When Generate the "Feedback on Doctor Performance" template
    Then Validate "Feedback on Doctor Performance" Section

    When Generate the "Referral Letter" template
    Then Validate "Referral Letter" Section

    # When Generate the "Nuerology" template
    # Then Validate "Nuerology" Section

    # When Generate the "Pediatrics" template
    # Then Validate "Pediatrics" Section

     Then Close Browser

  Scenario: 10. Launch the second browser 
    Given launch the browser with audio for the second conversation

  Scenario: 11. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 12. Open the existing patient 
    Then Open the existing patient

  Scenario: 13. Start Second Conversation In First Encounter
    Then Start the second conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 14. SOAP Note Generation For Second Conversation
    Then Verify SOAP note generated successfully

  Scenario: 15. Validate SOAP Note Content For Second Conversation
    Then Verify SOAP Note Content In Family History Under Subjective Section
    Then Close Browser

   Scenario: 16. Launch the Third browser 
    Given launch the browser with audio for the third conversation

  Scenario: 17. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 18. Open the existing patient 
    Then Open the existing patient

  Scenario: 19. Start Third Conversation In First Encounter
    Then Start the third conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 20. SOAP Note Generation For Third Conversation
    Then Verify SOAP note generated successfully

Scenario: 21. Validate SOAP Note Content For Third Conversation
    Then Verify SOAP Note Content In Vitals Under Objective Section

Scenario: 22.  Regenerate Quick Templates

    When Regenerate the "ICD & CPT codes" template
    When Regenerate the "Care Plan with Explanation" template
    When Regenerate the "Feedback on Doctor Performance" template
    When Regenerate the "Referral Letter" template

Scenario: 23. Verify multiple conversations in the Transcript tab
    Then Verify multiple conversations in the Transcript tab

Scenario: 24. Extract Original  transcript
     Then Extract Original  transcript

Scenario: 25. Combine all extracted audio transcripts
     Then Combine all extracted audio transcripts

  Scenario: 26. Validate Audio transcript matches with Original transcript
     Then verify combined Audio transcript matches with Original transcript

Scenario: 27. Verify multiple conversations in the Encounter
    Then Verify multiple conversations in the Encounter
      
     
  

  
