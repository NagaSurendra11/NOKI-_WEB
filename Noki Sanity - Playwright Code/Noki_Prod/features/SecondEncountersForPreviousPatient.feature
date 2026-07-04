Feature: Multiple Encounters for a Single Patient

  Scenario: 1. Launch the browser 
    Given launch the browser with audio for the second encounter

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
     Scenario: 3. Open the Newly Created patient 
    Then Search and Open the Created patient

  # Scenario: 3. Open existing patient from Patient page
  #   Then Open existing Patient From Patient Page

Scenario: 4. click on the second encounter
    Then Click on new encounter

 Scenario: 5. Check consent checkbox For Second encounter
    Then Check the consent checkbox

  Scenario: 6. Start conversation for Second encounter
    Then Start the conversation for New encounter
    Then Stop and verify context carry forward confirmation with Yes

  Scenario: 7. SOAP Note Generation For Second Encounter
    Then Verify SOAP note generated successfully

 Scenario: 8. Validate Second Conversation Content in SOAP Note
    Then Verify SOAP Note Content For "Second" Conversation

  Scenario: 9. Verify SOAP History Section 
    Then Verify SOAP History Section with value "true"
    Then Validate Section Lables in SOAP History

    Scenario: 10. Extract Original  transcript
     Then Extract Original  transcript

  Scenario: 11. Extract Audio  transcript
    Then Extract Audio  transcript

  Scenario: 12. Validate Audio transcript matches with Original transcript
     Then verify combined Audio transcript matches with Original transcript

Scenario: 13. Verify multiple encounters in Patient
    Then Verify multiple encounters in Patient

    # Scenario: 14. Archive and restore an encounter successfully
    # When Open the encounter menu
    # Then Get the encounter name
    # Then Archive the encounter
    # Then Navigate to archived encounters
    # Then Archived encounter name should match the original
    # When Restore the encounter
    # Then Validate the Restored Encounter
    # Then Close Browser

# Scenario: 25. Verify Finalize encounter
#     Then Finalize encounter and verify view-only mode

     
  

  
