Feature: SOAP note Translate

 Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 3. Open the Newly Created patient 
    Then Search and Open the Created patient

   Scenario: 35. Regenerate ICD & CPT code by updating through Transcript Edit
    # When Edit patient transcript
    # Then Regenerate the SOAP note
    # Then Verify "Subjective" section
    # Then Verify "Assessment" section
    Then Regenerate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" for newly added transcript content

#  Scenario: 36. Regenerate Care Plan by updating through Hey Noki
# #  #  Day1 (Stomach pain / digestive issue)
#     # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a gastroenterology expert is confirmed." and Validate Success Message

# # #  Day2 (Back pain)
#     When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an orthopedic spine specialist is confirmed." and Validate Success Message

# # #  Day3 (Shortness of breath / mild asthma)
#     # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a pulmonology expert is confirmed." and Validate Success Message

# # # Day4 (Skin rash / itching)
#     #  When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a dermatology expert is confirmed." and Validate Success Message

# # # Day5 (Urinary problem / burning, frequency)
#     #  When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a urology specialist is confirmed." and Validate Success Message

#     Then Regenerate the "Care Plan with Explanation" template
#     Then Validate "Care Plan with Explanation" for newly added content 

#     Scenario: 37. Regenerate Feedback on Doctor Performance
#     When Regenerate the "Feedback on Doctor Performance" template

#     Scenario: 38. Regenerate Referral Letter by updating through Hey Noki
#     # # Day1 (Stomach pain / digestive issue)
#     #  When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Neha Kapoor, Gastroenterologist at City Care Digestive Institute, for comprehensive evaluation and personalized management of recurrent abdominal pain and indigestion." and Validate Success Message

# # Day2 (Back pain)
#     When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Arjun Sethi, Spine and Orthopedic Specialist at Harmony Orthopedic Center, for detailed evaluation and customized treatment of chronic lower back pain." and Validate Success Message

# # # Day3 (Shortness of breath / mild asthma)
#     # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Kavita Sharma, Pulmonologist at Lakeside Respiratory Center, for thorough evaluation and individualized asthma management." and Validate Success Message

# # # Day4 (Skin rash / itching)
#     # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Meera Nanda, Dermatologist at Lakeside Skin and Allergy Clinic, for in-depth evaluation and personalized management of recurrent skin rash and itching." and Validate Success Message

# # # Day5 (Urinary problem / burning, frequency)
#     # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Rajeev Khanna, Urologist at Green Valley Medical Center, for comprehensive evaluation and management of urinary discomfort and frequency." and Validate Success Message


#     Then Regenerate the "Referral Letter" template
#     Then Validate "Referral Letter" for newly added content 