import sys
import whisper

audio_file = sys.argv[1]
output_file = "transcript_fr.txt"

# Load the Whisper model
model = whisper.load_model("medium")

# Transcribe the French audio file
result = model.transcribe(audio_file, language="fr")

# Save transcript with accents and punctuation preserved
with open(output_file, "w", encoding="utf-8") as f:
    f.write(result["text"])

print(output_file)  # Pass just the filename back to Node.js
