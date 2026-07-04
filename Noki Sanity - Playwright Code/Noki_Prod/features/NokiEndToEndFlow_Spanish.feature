Feature: Spanish Noki End to End flow

Scenario: 1. Launch the browser 
    Given launch the browser with audio for the first conversation

  Scenario: 2. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials

  Scenario: 3. Change Langugae and Navigate to Patient's Module
    Then Navigate to the Change Language
    Then Navigate to the Patient page

  Scenario: 4. Create new patient and validate success message
    Then Create a new patient
    Then Verify patient creation success message
    # Then Open the patient

  Scenario: 5. Check consent checkbox
    Then Check the consent checkbox

  Scenario: 6. Start the first conversation
    Then Start the first conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 7. Generate the SOAP Note and validate success message
  Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully

  Scenario: 8. Validate SOAP Note Section Lables
    Then Validate SOAP note Section Lables
      Then Close Browser

   Scenario: 9. Launch the second browser 
    Given launch the browser with audio for the second conversation

  Scenario: 10. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 11. Open the existing patient 
     Then Open the existing patient
   
  Scenario: 12. Start Second Conversation In First Encounter
    Then Start the second conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 13. SOAP Note Generation For Second Conversation
    Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully

 Scenario: 14. Validate SOAP Note Content For Second Conversation
    Then Verify SOAP Note Content For "Second" Conversation
    Then Close Browser

   Scenario: 15. Launch the Third browser 
    Given launch the browser with audio for the third conversation

  Scenario: 16. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 17. Open the existing patient 
    Then Open the existing patient

  Scenario: 18. Start Third Conversation In First Encounter
    Then Start the third conversation and wait for audio to complete
    Then Stop the  conversation

  Scenario: 19. SOAP Note Generation For Third Conversation
   Then Verify SOAP note generated steps
    Then Verify SOAP note generated successfully
   

Scenario: 20. Validate SOAP Note Content For Third Conversation
    # Then Verify SOAP Note Content In Vitals Under Objective Section
    Then Verify SOAP Note Content For "Third" Conversation

Scenario: 21. Verify multiple conversations in the Transcript tab
    Then Verify multiple conversations in the Transcript tab

Scenario: 22. Extract Original  transcript
     Then Extract Original  transcript

Scenario: 23. Combine all extracted audio transcripts
     Then Combine all extracted audio transcripts

  Scenario: 24. Validate Audio transcript matches with Original transcript
     Then verify combined Audio transcript matches with Original transcript

  Scenario: 25. Verify multiple conversations in the Encounter
    Then Verify multiple conversations in the Encounter

    Scenario: 26. Generate ICD & CPT codes Quick Templates
    When Generate the "Códigos ICD y CPT" Template
    Then Validate "Códigos ICD y CPT" Tab
    Then Validate "Códigos ICD y CPT" Labels

    Scenario: 27. Generate Care Plan with Explanation Quick Templates
    When Generate the "Plan de Cuidados con Explicación" Template
    Then Validate "Plan de Cuidados con Explicación" Tab
    Then Validate "Plan de Cuidados con Explicación" Labels

    Scenario: 28. Generate Feedback on Doctor Performance Quick Templates
    When Generate the "Comentarios sobre el Desempeño del Doctor" Template
    Then Validate "Comentarios sobre el Desempeño del Doctor" Tab
    Then Validate "Comentarios sobre el Desempeño del Doctor" Labels

    Scenario: 29. Generate Referral Letter Quick Templates
    When Generate the "Carta de Derivación" Template
    Then Validate "Carta de Derivación" Tab
    Then Validate "Carta de Derivación" Labels
    
    Then Close Browser

   Scenario: 30. Launch the Fourth browser 
    Given launch the browser with audio for the Hey Noki Audio

  Scenario: 31. Login to Noki with valid credentials 
    Given login to the application
    Then Enter valid login credentials
    
  Scenario: 32. Open the existing patient 
    Then Open the existing patient

 Scenario: 33. Validate Soap Note by updating through Hey Noki Manual Instruction
  # # Day1
    #  When SOAP Note through Hey Noki Manual Input "El grupo sanguíneo del paciente es B+" and Validate Success Message
    #  Then Verify "Información del Paciente" section "Grupo Sanguíneo"

# Day2
    #  When SOAP Note through Hey Noki Manual Input "El paciente no fuma, bebe alcohol socialmente y trabaja como ingeniero de software." and Validate Success Message
    #  Then Verify "Subjetivo" section "Historia social"

    #  When SOAP Note through Hey Noki Manual Input "Antecedentes de hipertensión e hiperlipidemia; apendicectomía a los 19 años." and Validate Success Message
    #  Then Verify "Subjetivo" section "Antecedentes médicos"

# # Day3
    #  When SOAP Note through Hey Noki Manual Input "Los síntomas comenzaron hace 7 días, empeoraron con la actividad y no han mejorado con medicamentos de venta libre" and Validate Success Message
    #  Then Verify "Subjetivo" section "Historia de la enfermedad actual"
  
    #  When SOAP Note through Hey Noki Manual Input "El padre tenía hipertensión y murió de un infarto; la madre tiene diabetes tipo 2." and Validate Success Message
    #  Then Verify "Subjetivo" section "Historia familiar"

# # Day4
    #  When SOAP Note through Hey Noki Manual Input "Presión arterial de 142/88 mmHg, frecuencia cardíaca de 84 lpm, frecuencia respiratoria de 16 respiraciones por minuto, temperatura de 98.6°F y saturación de oxígeno del 98% en aire ambiente." and Validate Success Message
    #  Then Verify "Objetivo" section "Signos vitales"

    #  When SOAP Note through Hey Noki Manual Input "Ibuprofeno ocasional para dolores de cabeza." and Validate Success Message
    #  Then Verify "Información adicional" section "Medicamentos"

# # Day5
     When SOAP Note through Hey Noki Manual Input "Alérgico a medicamentos sulfa y cacahuetes." and Validate Success Message
     Then Verify "Información adicional" section "Alergias"
    
     When SOAP Note through Hey Noki Manual Input "Las vacunas contra COVID-19, influenza y Tdap están al día." and Validate Success Message
     Then Verify "Información adicional" section "Vacunas"


   Scenario: 34. Validate Soap Note by updating through Hey Noki Voice Input

# # Day1

    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Información adicional" section "Medicamentos" in the SOAP Note
    #  Then Validate for newly added content in "Información adicional" section "Alergias" in the SOAP Note
    #  Then Validate for newly added content in "Información adicional" section "Vacunas" in the SOAP Note

# # Day2
    #  When Hey Noki Audio Voice Input and Validate Success Message
    #  Then Validate for newly added content in "Objetivo" section "Signos vitales" in the SOAP Note

# Day3
  # When Hey Noki Audio Voice Input and Validate Success Message  
  # Then Validate for newly added content in "Subjetivo" section "Historia social" in the SOAP Note
  # Then Validate for newly added content in "Subjetivo" section "Antecedentes médicos" in the SOAP Note

# # Day4
    # When Hey Noki Audio Voice Input and Validate Success Message

    # Then Validate for newly added content in "Subjetivo" section "Historia de la enfermedad actual" in the SOAP Note
    # Then Validate for newly added content in "Subjetivo" section "Historia familiar" in the SOAP Note
 

# # Day5
     When Hey Noki Audio Voice Input and Validate Success Message
     Then Validate for newly added content in "Información del Paciente" section "Grupo Sanguíneo" in the SOAP Note

    
  Scenario: 35. Regenerate ICD & CPT codes by updating through Transcript Edit
    When Edit patient transcript
    Then Regenerate the SOAP note
    Then Verify "Subjetivo" section
    Then Verify "Evaluación" section
    Then Regenerate the "Códigos ICD y CPT" template
    Then Validate "Códigos ICD y CPT" for newly added content 

    Scenario: 36. Regenerate Care Plan by updating through Hey Noki
    # When Hey Noki Manual Input "Procedimiento incluye examen neurológico completo, análisis de sangre y estudios de imagen como TAC o RMN de cráneo y columna cervical." and Validate Success Message
   #  Day1
    # When Hey Noki Manual Input "En la sección del Plan, agregar procedimiento como Consulta con un especialista en neurología confirmada." and Validate Success Message
# #  Day2
    # When Hey Noki Manual Input "En la sección del Plan, agregar procedimiento como Consulta con un especialista en neurología confirmada." and Validate Success Message
# #  Day3
    # When Hey Noki Manual Input "En la sección del Plan, agregar procedimiento como Consulta con un especialista en medicina interna confirmada." and Validate Success Message
# # Day4
    # When Hey Noki Manual Input "En la sección del Plan, agregar procedimiento como Consulta con un especialista en cardiología confirmada." and Validate Success Message
# # Day5 
    When Hey Noki Manual Input "En la sección del Plan, agregar procedimiento como Consulta con un gastroenterólogo confirmada" and Validate Success Message

    Then Regenerate the "Plan de Cuidados con Explicación" template
    Then Validate "Plan de Cuidados con Explicación" for newly added content 

    Scenario: 37. Regenerate Feedback on Doctor Performance by updating through Hey Noki
    When Regenerate the "Comentarios sobre el Desempeño del Doctor" template

    Scenario: 38. Regenerate Referral Letter by updating through Hey Noki
    # When Hey Noki Manual Input "El paciente es derivado a neurología por cefaleas persistentes y hormigueo en la mano izquierda; se solicita evaluación especializada." and Validate Success Message
  # Day1
    #  When Hey Noki Manual Input "El paciente ha sido remitido a la Dra. Kavita Sharma, especialista en trastornos de dolor de cabeza y nervios en el Centro Médico Lakeside, para una evaluación exhaustiva y planificación de tratamiento personalizado." and Validate Success Message
    # # Day2
    # When Hey Noki Manual Input "El paciente ha sido remitido a la Dra. Kavita Sharma, especialista en neurología en el Centro Médico Lakeside, para una evaluación detallada y manejo personalizado." and Validate Success Message
    # # Day3
      # When Hey Noki Manual Input "El paciente ha sido remitido al Dr. Rajeev Khanna, especialista en medicina interna en el Centro Médico Green Valley, para una evaluación completa y tratamiento de fiebre alta recurrente." and Validate Success Message
    # # Day4
      # When Hey Noki Manual Input "El paciente ha sido remitido al Dr. Anil Mehta, cardiólogo en el Instituto del Corazón City Heart, para una evaluación integral y manejo personalizado del dolor en el pecho." and Validate Success Message
    # # Day5
      When Hey Noki Manual Input "El paciente ha sido remitido a la Dra. Laura Sánchez, especialista en gastroenterología en el Centro de Salud Digestiva del Valle, para una evaluación completa y planificación de tratamiento." and Validate Success Message

    Then Regenerate the "Carta de Derivación" template
    Then Validate "Carta de Derivación" for newly added content 

Scenario: 39. Archive and restore an encounter successfully
    When Open the encounter menu
    Then Get the encounter name
    Then Archive the encounter
    Then Navigate to archived encounters
    Then Archived encounter name should match the original
    When Restore the encounter
    Then Validate the Restored Encounter
    
    Scenario: 40. Translate SOAP note from Spanish to English and verify translations
  Then Verify Translate button is enable or not
  Then Verify Translate Options As "Inglés"
  Then Translate the SOAP note from "Español" to "Inglés"
  Then Validate Translated "Inglés" SOAP Note Headers
  

  Scenario: 41. Translate SOAP note from English to French and verify translations
  Then Verify Translate button is enable or not
  Then Verify Translate Options As "Español, Francés"
  Then Translate the SOAP note from "Inglés" to "Francés"
  Then Validate Translated "Francés" SOAP Note Headers

  Scenario: 42. Translate SOAP note from French to English and verify translations
  Then Verify Translate Options As "Inglés"
  Then Translate the SOAP note from "Francés" to "Inglés"
  Then Validate Translated "Inglés" SOAP Note Headers

Scenario: 43. Translate SOAP note from English to Spanish and verify translations
  Then Verify Translate button is enable or not
  Then Verify Translate Options As "Español, Francés"
  Then Translate the SOAP note from "Inglés" to "Español"
  Then Validate Translated "Español" SOAP Note Headers
  Then Verify Translate Options As "Inglés"


Scenario: 44. Finalize the Encounter
    Then Verify Encounter Finalized With Grey Out

Scenario: 45. Email SOAP Note

Then Email SOAP Note
Then Validate SOAP Note in Email

Scenario: 46. Print SOAP Note and save with current date
Then Print the SOAP Note and save "Spanish_SOAPNote_Prod_Sanity" in the "Spanish" folder
And The printed SOAP file should exist in the "Spanish" folder

Scenario: 47. Copy SOAP Note

Then Copy SOAP Note
Then Write the SOAP content into a file and open Notepad in folder "Spanish"
Then Content in the file from folder "Spanish" should match the copied SOAP
Then Change Language From Spanish To English