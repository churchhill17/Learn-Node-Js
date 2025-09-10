const fs = require("fs");
const path = require("path");
const axios = require("axios");
const googleTTS = require("google-tts-api");

/**
 * Fetches an MP3 URL from Google Translate TTS, downloads it, and saves it.
 * @param {string} text
 * @param {string} filename
 * @returns {Promise<string>}
 */

async function createAudio(text, filename = "output.mp3") {
  // 1) get a pre‑signed MP3 URL
  const url = await googleTTS.getAudioUrl(text, {
    lang: "en",
    slow: false,
    host: "http://translate.google.com",
  });

  // 2) download the stream
  const filepath = path.resolve(__dirname, "../public", filename);
  const response = await axios({
    url,
    method: "GET",
    responseType: "stream",
  });

  // 3) pipe to file
  return new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(filepath);
    response.data.pipe(writer);
    writer.on("finish", () => resolve(filepath));
    writer.on("error", reject);
  });
}

module.exports = { createAudio };
