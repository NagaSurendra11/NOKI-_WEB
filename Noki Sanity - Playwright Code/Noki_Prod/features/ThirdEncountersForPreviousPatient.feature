Feature: Multiple Encounters for a Single Patient
  
   Scenario: 1. Launch the browser 
    Given launch the browser with audio for the third encounter

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 3. Open existing patient from Patient page
    Then Open existing Patient From Patient Page

Scenario: 4. click on the third encounter
    Then Click on new encounter

 Scenario: 5. Check consent checkbox For Third encounter
    Then Check the consent checkbox

  Scenario: 6. Start conversation for Third encounter
    Then Start the conversation for New encounter
    Then Stop and verify context carry forward confirmation

  Scenario: 7. SOAP Note Generation For Third Encounter
    Then Verify SOAP note generated successfully

  Scenario: 8. Validate SOAP Note Section Lables
    Then Validate SOAP note Section Lables

  Scenario: 9. Verify SOAP History Section 
    Then Verify SOAP History Section with value "true"
    Then Validate Section Lables in SOAP History

    Scenario: 10. Extract Original  transcript
     Then Extract Original  transcript

  Scenario: 11. Extract Audio  transcript
    Then Extract Audio  transcript

  Scenario: 12. Validate Audio transcript matches with Original transcript
     Then verify Orginal transcript matches with Audio transcript

Scenario: 13. Verify multiple encounters in Patient
    Then Verify multiple encounters in Patient

# Scenario: 25. Verify Finalize encounter
#     Then Finalize encounter and verify view-only mode

     
  

  
