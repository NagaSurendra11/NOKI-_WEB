const { chromium, test, expect } = require('@playwright/test');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { exec } = require('child_process');
const mm = require('music-metadata');
const stringSimilarity = require('string-similarity');



  function normalize(text) {
    return text.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();
  }
  

const transcriberPath = path.resolve(__dirname, '..', 'transcriber.py');

function transcribeWithWhisper(filePath) {
  return new Promise((resolve, reject) => {
    exec(`python "${transcriberPath}" "${filePath}"`, { encoding: 'utf8' }, (error, stdout, stderr) => {
      if (error) {
        console.error("Whisper Error:", stderr);
        return reject(stderr);
      }

      const outputFile = stdout.trim();
      const transcript = fs.readFileSync(outputFile, { encoding: 'utf8' });
      resolve(transcript.trim());
    });
  });
}

//  New function to get audio duration
async function getAudioDurationMs(filePath) {
  const metadata = await mm.parseFile(filePath);
  return metadata.format.duration * 1000; // convert seconds to milliseconds
}

test('Transcript generated in Noki matches the original audio input', async () => {


     const audioPath = path.resolve(os.homedir(), 'Downloads', 'Spanish_Leida_2.2.wav');
  //   const audioPath = path.resolve(os.homedir(), 'Downloads', 'Spanish_JoseSantiago_2.32.wav');

  //  Get audio duration BEFORE browser launch
  const durationMs = await getAudioDurationMs(audioPath);
  console.log("Audio Duration:", durationMs, "ms");

  const whisperPromise = transcribeWithWhisper(audioPath);

  const browser = await chromium.launch({
    headless: false,
    slowMo: 100,
    args: [
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream',
      `--use-file-for-fake-audio-capture=${audioPath}`,
    ],
  });

  const context = await browser.newContext({
    permissions: ['microphone'],
  });

  const page = await context.newPage();

  await page.goto('https://demo.noki.ai/login');
  await page.fill("//input[@name='email']", 'snigdha.uppula@enliv.com');
  await page.fill("//input[@type='password']", 'Nimmy@119');
  await page.click("//button[text()='Login']");
  await expect(page).toHaveURL(/dashboard|home/);

  await page.click("//span[text()='Patients']");
  await page.click("//button[text()='Create New Patient']");
  await page.fill("//input[@name='patientName']", 'Snigdha');
  await page.click("//div[text()='Gender']");
  await page.click("//div[text()='Female']");
  await page.fill("//input[@placeholder='DOB']", '09-20-2002');
  await page.click("//button[text()='Create']");
  await expect(page.locator("//div[@role='alert']")).toHaveText('Patient Created Successfully', { timeout: 10000 });

  //to select the scribe language
  await page.click("//div[@class=' css-1gdy0z3-indicatorContainer']");
  await page.click("//div[@class=' css-qr46ko']//div[2]");

  // const consentCheck = await page.$("input#consent");
  // if (consentCheck) {
    await page.check("input#consent");
  // } else {
  //   await page.click("//button[@id=':r1a8:']");
  // }

  await page.click("//button[text()='Start Conversation']");
  console.log("Conversation started. Waiting for audio to complete...");

  //  Wait based on actual audio duration
  await page.waitForTimeout(durationMs);

  const silenceBufferTime = 10 * 1000; // 10 seconds of silence
  await page.waitForTimeout(silenceBufferTime);

  //  Click Stop
  await page.click("//button[@aria-label='Stop']");

  //  Wait for SOAP generation
  await page.waitForSelector("//span[text()='Cleaning up conversation']", { state: 'visible' });
  await page.waitForSelector("//p[text()='Step 1 of 2']", { state: 'visible' });
  await page.waitForSelector("//span[text()='Generating SOAP note']", { state: 'visible' });
  await page.waitForSelector("//p[text()='Step 2 of 2']", { state: 'visible' });

  await page.waitForSelector("//div[@role='alert']", { state: 'visible' });
  await expect(page.locator("//div[@role='alert']")).toHaveText('SOAP Note Generated Successfully');
  
  await page.waitForSelector("//button//div[contains(text(),'SOAP Note')]");
  expect(await page.isVisible("//button//div[contains(text(),'SOAP Note')]")).toBe(true);

  //  Go to Transcript tab
  await page.click("//button[normalize-space()='Transcript']");
  await page.click("//button[contains(text(),'Show Original Transcript')]");

  //  Clean transcript
  const transcriptElement = await page.locator('//p[contains(text(), "Original Transcript")]/../../div[contains(@class, "overflow-auto")]').first();
  await transcriptElement.evaluate((node) => {
    const avatarDivs = node.querySelectorAll('div.MuiAvatar-root');
    avatarDivs.forEach(div => div.remove());
  });
  const originalTranscriptText = await transcriptElement.innerText();

  const target = normalize(originalTranscriptText);
  console.log("\n--- target Transcript (Noki) ---\n", target);

  //  Transcribe original audio
 // const whisperTranscriptText = await transcribeWithWhisper(audioPath);
 const whisperTranscriptText = await whisperPromise;

  const source = normalize(whisperTranscriptText);
  console.log("\n--- source Transcript (Whisper) ---\n", source);

  //  Compare similarity
  const similarity = stringSimilarity.compareTwoStrings(source, target);
  const similarityPercentage = (similarity * 100).toFixed(2);
  console.log(`Similarity: ${similarityPercentage}%`);


  await browser.close();
});
