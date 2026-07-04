Feature: Regenerate SOAP Note With Edited Transcript

  Scenario: Regenerate SOAP Note With Edited Transcript
    Given launch the browser with fake audio
    And login to the application
    When start conversation from patient screen
    And stop the conversation
    Then verify SOAP note generated successfully
    When edit patient transcript
    And edit doctor transcript
    And regenerate the SOAP note
    Then verify subjective section
    And verify objective section
    And verify additional info section
