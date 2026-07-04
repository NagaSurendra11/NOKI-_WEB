Feature: SOAP note Translate

 Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 3. Open the existing patient 
    Then Open the existing patient

  Scenario: 34. Validate Soap Note by updating through Hey Noki
  # # Day1
  #    When SOAP Note through Hey Noki Manual Input "Patient blood group is B+" and Validate Success Message
  #    Then Verify "Patient Information" section "Blood Group"

# Day2
    #  When SOAP Note through Hey Noki Manual Input "Patient is a non smoker, drinks alcohol socially, and works as a software engineer." and Validate Success Message
    #  Then Verify "Subjective" section "Social History"

    #  When SOAP Note through Hey Noki Manual Input "History of hypertension and hyperlipidemia; appendectomy at age 19." and Validate Success Message
    #  Then Verify "Subjective" section "Past Medical History"

# # Day3
     When SOAP Note through Hey Noki Manual Input "Symptoms began 7 days ago, worsened with activity, and have not improved with OTC medications." and Validate Success Message
     Then Verify "Subjective" section "History of Present Illness"
  
     When SOAP Note through Hey Noki Manual Input "Father had hypertension and died of MI; mother has type 2 diabetes." and Validate Success Message
     Then Verify "Subjective" section "Family History"

# # Day4
#      When SOAP Note through Hey Noki Manual Input "blood pressure 142/88 mmHg, heart rate 84 bpm, respiratory rate 16 breaths per minute, temperature 98.6°F, and oxygen saturation 98% on room air." and Validate Success Message
#      Then Verify "Objective" section "Vital Signs"

#       When SOAP Note through Hey Noki Manual Input "Occasional ibuprofen for headaches" and Validate Success Message
#      Then Verify "Additional Information" section "Medications"

# # Day5
#      When SOAP Note through Hey Noki Manual Input "Allergic to sulfa drugs and peanuts" and Validate Success Message
#      Then Verify "Additional Information" section "Allergies"

#       When SOAP Note through Hey Noki Manual Input "COVID-19, influenza, and Tdap vaccinations are up to date." and Validate Success Message
#      Then Verify "Additional Information" section "Immunizations"


    Scenario: 35. Regenerate ICD & CPT code by updating through Hey Noki
    When Edit patient transcript
    Then Regenerate the SOAP note
    Then Verify "Subjective" section
    Then Verify "Assessment" section
    Then Regenerate the "ICD & CPT codes" template
    Then Validate "ICD & CPT codes" for newly added content 

    Scenario: 36. Regenerate Care Plan by updating through Hey Noki
  #  #  Day1
  #   When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a cardiology expert is confirmed." and Validate Success Message
  # #  Day2
    # When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an orthopedic specialist is confirmed." and Validate Success Message
  # #  Day3
      When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a neurology expert is confirmed." and Validate Success Message
 # # Day4
 #     When Hey Noki Manual Input "In the Plan section add procedure as Consultation with a neurology expert is confirmed." and Validate Success Message
 # # Day5 
 #     When Hey Noki Manual Input "In the Plan section add procedure as Consultation with an internal medicine specialist is confirmed." and Validate Success Message

    Then Regenerate the "Care Plan with Explanation" template
    Then Validate "Care Plan with Explanation" for newly added content 

    Scenario: 37. Regenerate Feedback on Doctor Performance
    When Regenerate the "Feedback on Doctor Performance" template

    Scenario: 38. Regenerate Referral Letter by updating through Hey Noki
    # # Day1
    #  When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Anil Mehta, Cardiologist at City Heart Institute, for comprehensive evaluation and personalized management of chest pain." and Validate Success Message
    # # Day2
    # When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Ritu Malhotra, Shoulder and Upper Limb Specialist at Harmony Orthopedic Center, for detailed evaluation and customized treatment of frozen shoulder." and Validate Success Message
    # # Day3
      When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Kavita Sharma, Stroke and Neurovascular Specialist at Lakeside Medical Center, for thorough evaluation and individualized post-stroke management." and Validate Success Message
    # # Day4
    #   When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Kavita Sharma, Headache and Nerve Disorder Specialist at Lakeside Medical Center, for in-depth evaluation and personalized migraine management." and Validate Success Message
    # # Day5
    #   When Hey Noki Manual Input "In Additional Information add the patient has been referred to Dr. Rajeev Khanna, Internal Medicine Specialist at Green Valley Medical Center, for comprehensive evaluation and management of recurrent high fever." and Validate Success Message

    Then Regenerate the "Referral Letter" template
    Then Validate "Referral Letter" for newly added content 