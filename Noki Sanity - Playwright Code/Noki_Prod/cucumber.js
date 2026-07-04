module.exports = {
  default: {
    timeout: 80000,
  
  // //  English   
    //   require: [
    //    'tests/hooks.js',
    //   'tests/ND_00_NokiEndToEndFlow/Test_NokiEndToEndFlowSet2.spec.js'
      
    // ],
    // format: ['html:reports/English_Noki_Sanity_Test_Results.html', 'progress'], 
    // paths: ['features/NokiEndToEndFlow_Set2.feature'],

    // parallel: 0,
    

    // // Spanish

    require: [
       'tests/hooks.js',
      'tests/ND_00_NokiEndToEndFlow/Test_NokiEndToEndFlowSet2_Spanish.spec.js'
      
    ],
    format: ['html:reports/Spanish_Noki_Sanity_Test_Results.html', 'progress'], 
    paths: ['features/NokiEndToEndFlow_Set2_Spanish.feature'],
    parallel: 0,

    
    // require: [
    //    'tests/hooks.js',
    //   'tests/ND_00_NokiEndToEndFlow/Test_NokiEndToEndFlowSet3.spec.js'
      
    // ],

    // format: ['html:reports/MultipleEncountersForASinglePatient.html', 'progress'], 
    // paths: ['features/MultipleEncountersForASinglePatient.feature'],
    // parallel: 0,

  }
};

