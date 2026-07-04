Feature: English Transcript Verification Using Whisper

  Scenario: 1. Launch the browser 
    Given launch the browser with fake audio for transcript validation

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

  Scenario: 6. Start conversation
    Then Start the conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 7. Generate the SOAP Note and validate success message
    Then Verify SOAP note generated successfully

  Scenario: 8. Extract Original  transcript
     Then Extract Original  transcript

  Scenario: 9. Extract Audio  transcript
    Then Extract Audio  transcript

  Scenario: 10. Validate Orginal transcript matches with Audio transcript
     Then verify Orginal transcript matches with Audio transcript

  Scenario: 11. Close the browser
     Then close the browser