// utils/audioUtils.js

const path = require('path');
const os = require('os');
const fs = require("fs");
const mm = require('music-metadata');
const { chromium } = require('@playwright/test');
const { exec } = require('child_process');

/**
 * Get the duration of an audio file in milliseconds.
 * @param {string} filePath - Absolute path to the audio file.
 * @returns {Promise<number>} Duration in milliseconds.
 */
async function getAudioDurationMs(filePath) {
  const metadata = await mm.parseFile(filePath);
  return metadata.format.duration * 1000;
}

/**
 * Launch a Playwright browser context with fake audio input from a file.
 * @param {string} audioFileName - Name of the .wav file inside Downloads folder.
 * @returns {Promise<{ browser, context, durationMs }>}
 */
async function launchBrowserWithFakeAudio(audioFileName) {
  const audioPath = path.resolve(os.homedir(), 'Downloads', audioFileName);
  const durationMsOriginal  = await getAudioDurationMs(audioPath);
    const durationMs = durationMsOriginal + 10_000;
  console.log("Audio Duration:", durationMs, "ms");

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
    permissions: ['clipboard-read', 'clipboard-write','microphone'],
  });

  
  return { browser, context, durationMs };
}

/**
 * Normalize the text to lowercase and trim excess whitespace.
 * @param {string} text - The text to normalize.
 * @returns {string} The normalized text.
 */
function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

/**
 * Transcribe an audio file using Whisper and the appropriate language model.
 * @param {string} filePath - The path to the audio file.
 * @param {string} language - The language of the transcription (e.g., 'en', 'fr').
 * @returns {Promise<string>} The transcribed text.
 */
// function transcribeWithWhisper(filePath, language) {
//   return new Promise((resolve, reject) => {
//     const transcriberPath = path.resolve(__dirname,  `../tests/transcriber_${language}.py`);
    
//     exec(`python "${transcriberPath}" "${filePath}"`, (error, stdout, stderr) => {
//       if (error) {
//         console.error(`Whisper Error for ${language}:`, stderr);
//         reject(stderr);
//       } else {
//         resolve(stdout.trim());
//       }
//     });
//   });
// }

function transcribeWithWhisper(filePath, language) {
  return new Promise((resolve, reject) => {
    const transcriberPath = path.resolve(__dirname, `../tests/transcriber_${language}.py`);

    exec(`python "${transcriberPath}" "${filePath}"`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Whisper process failed for ${language}:`, stderr);
        return reject(new Error(`Whisper process error: ${stderr}`));
      }

      const result = stdout.trim();
      if (!result) {
        console.error(`Whisper returned empty output for ${language}`);
        return reject(new Error(`Whisper output is empty for ${language}`));
      }

      resolve(result);
    });
  });
}

function transcribeWithWhisperSpanish(filePath, language) {
  return new Promise((resolve, reject) => {
    const transcriberPath = path.resolve(__dirname, `../tests/transcriber_${language}.py`);

    exec(`python "${transcriberPath}" "${filePath}"`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Whisper process failed for ${language}:`, stderr);
        return reject(new Error(`Whisper process error: ${stderr}`));
      }

      const outputFile = stdout.trim();
      const fullPath = path.resolve(__dirname, '..', outputFile);

      if (!fs.existsSync(fullPath)) {
        return reject(new Error(`Transcript file not found: ${fullPath}`));
      }

      const transcript = fs.readFileSync(fullPath, "utf-8").trim();
      if (!transcript) {
        return reject(new Error("Transcript file is empty"));
      }

      resolve(transcript);
    });
  });
}

module.exports = {
  getAudioDurationMs,
  launchBrowserWithFakeAudio,
  normalize,
  transcribeWithWhisper,
  transcribeWithWhisperSpanish,
};
