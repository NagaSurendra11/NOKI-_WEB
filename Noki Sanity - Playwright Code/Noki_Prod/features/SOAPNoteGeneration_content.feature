Feature: SOAP Note Generation For New Patient Workflow

   Scenario: 1. Launch the browser 
    Given launch the browser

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

  Scenario: 7. Generate the SOAP Note and validate Content
    Then Verify SOAP note generated successfully
    Then Validate SOAP note headers and footers
