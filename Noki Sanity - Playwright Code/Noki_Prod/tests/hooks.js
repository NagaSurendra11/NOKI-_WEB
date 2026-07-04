
const { BeforeAll, AfterAll } = require('@cucumber/cucumber');


BeforeAll(function () {
  const startTime = new Date().toLocaleString();
  console.log(`\n========== Test Execution Started at: ${startTime} ==========\n`);
});


AfterAll(function () {
  const endTime = new Date().toLocaleString();
  console.log(`\n========== Test Execution Ended at: ${endTime} ==========\n`);
});

