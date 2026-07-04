const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap', // other options: 'hierarchy', 'foundation', 'simple'
  jsonFile: 'reports/cucumber_report.json',
  output: 'reports/cucumber_report.html',
  reportSuiteAsScenarios: true,
  launchReport: true, 
  scenarioTimeStamp: true,// auto-open report in browser
  metadata: {
      "App Version":"1.0.0",
      "Test Environment": "STAGING",
      "Browser": "Chrome 120",
      "Platform": "Windows 11",
      "Executed": "Local"
  }
};

reporter.generate(options);
