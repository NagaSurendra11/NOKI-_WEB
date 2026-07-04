Feature: Generating and Regenerating Quick Templates For SOAP Note

#  Scenario: 1. Launch the browser 
#     Given launch the browser with audio for the first conversation

#   Scenario: 2. Login to Noki with valid credentials 
#     Given login to the application
#     Then Enter valid login credentials
    
#   Scenario: 3. Open the existing patient 
#     Then Open the existing patient

#   Scenario: 4. Validate CDSS, Transcript, and SOAP sections
#     Then Validate CDSS, Transcript, and SOAP sections

  #  Scenario: 5. Generate ICD & CPT codes Quick Templates
  #   When Generate the "ICD & CPT codes" Template
  #   Then Validate "ICD & CPT codes" Tab
  #   Then Validate "ICD & CPT codes" Labels

  #   Scenario: 6. Generate Care Plan with Explanation Quick Templates
  #   When Generate the "Care Plan with Explanation" Template
  #   Then Validate "Care Plan with Explanation" Tab
  #   Then Validate "Care Plan with Explanation" Labels

  #   Scenario: 7. Generate Feedback on Doctor Performance Quick Templates
  #   When Generate the "Feedback on Doctor Performance" Template
  #   Then Validate "Feedback on Doctor Performance" Tab
  #   Then Validate "Feedback on Doctor Performance" Labels

  #   Scenario: 8. Generate Referral Letter Quick Templates
  #   When Generate the "Referral Letter" Template
  #   Then Validate "Referral Letter" Tab
  #   Then Validate "Referral Letter" Labels

    # Scenario: 9. Regenerate ICD & CPT codes Quick Templates
    # # When Hey Noki Voice Input "In assessment under Primary diagnosis  add Migraine without aura" and Validate Success Message
    # When Hey Noki Voice Input "add Migraine without aura" and Validate Success Message
    # Then Regenerate the "ICD & CPT codes" template
    # Then Validate "ICD & CPT codes" for newly added content 

    # Scenario: 10. Regenerate Care Plan with Explanation Quick Templates
    # When Hey Noki Voice Input "In the Plan section add procedure as neurological consultation scheduled" and Validate Success Message
    # Then Regenerate the "Care Plan with Explanation" template
    # Then Validate "Care Plan with Explanation" for newly added content 

    # Scenario: 11. Regenerate Feedback on Doctor Performance Quick Templates
    # When Regenerate the "Feedback on Doctor Performance" template

    # Scenario: 12. Regenerate Referral Letter Quick Templates
    # When Hey Noki Voice Input "In Additional Information add The patient is referred to Dr. Prem, Neurology Specialist at City Hospital, for further evaluation." and Validate Success Message
    # Then Regenerate the "Referral Letter" template
    # Then Validate "Referral Letter" for newly added content 

  # Then Close Browser

   Scenario: 13. Launch the Fourth browser 
    Given launch the browser with audio for the Hey Noki Audio

  Scenario: 14. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 15. Open the existing patient 
    Then Open the existing patient

   Scenario: 16. Hey Noki Auido Voice Input

   When Hey Noki Audio Voice Input and Validate Success Message
  #  Then Validate for newly added content 4 In SOAP Note 
  #  Then Validate for newly added content 5 In SOAP Note
   Then Validate for newly added content 6 In SOAP Note

