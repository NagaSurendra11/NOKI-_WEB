Feature: Archive and Restore Encounter


   Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 3. Open the existing patient 
    Then Open the patient

   Scenario: 4. Archive and restore an encounter successfully
    When Open the encounter menu
    Then Get the encounter name
    Then Archive the encounter
    Then Navigate to archived encounters
    Then Archived encounter name should match the original
    When Restore the encounter
    Then Validate the Restored Encounter
    
Scenario: 5. Finalize the Encounter
    Then Verify Encounter Finalized With Grey Out





