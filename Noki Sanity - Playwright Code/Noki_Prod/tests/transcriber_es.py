
# import whisper
# import sys
# import json

# if len(sys.argv) < 2:
#     print("Usage: python transcriber.py <audio_file>")
#     sys.exit(1)

# audio_file = sys.argv[1]
# model = whisper.load_model("large")

# result = model.transcribe(
#     audio_file,
#     language="Spanish",
#     fp16=False,
#     verbose=False,
#     task="transcribe",
# initial_prompt="Transcribe con signos de puntuación, acentos y símbolos como ¿ y ¡.",
# temperature=0

# )

# # Print with proper UTF-8 encoding and fallback in case of terminal issue
# print(json.dumps(result["text"], ensure_ascii=False))

# import sys
# import whisper

# # Ensure the audio file path is passed as a command-line argument
# if len(sys.argv) < 2:
#     print("Usage: python transcriber.py <audio_file_path>")
#     sys.exit(1)

# # Load the audio file path from the command-line argument
# audio_file = sys.argv[1]

# # Load the Whisper model (you can use "base", "medium", or "large")
# model = whisper.load_model("medium")  # You can change this as per your needs

# # Try to load the audio and handle any potential errors
# try:
#     result = model.transcribe(audio_file, language="es")
#     # Print the transcription with accents and punctuation preserved
#     print("Transcription:", result["text"])
# except Exception as e:
#     print("Error during transcription:", str(e))
# def clean_text(text):
#     return text.replace('�', ' ').strip()

# # Get the clean transcription
# clean_transcription = clean_text(result["text"])
# print("Cleaned Transcription:", clean_transcription)

import sys
import whisper

audio_file = sys.argv[1]
output_file = "transcript_es.txt"

# Load the Whisper model
model = whisper.load_model("base")

# Transcribe the Spanish audio file
result = model.transcribe(audio_file, language="es")

# Save transcript with accents and punctuation preserved
with open(output_file, "w", encoding="utf-8") as f:
    f.write(result["text"])

print(output_file)  # Pass just the filename back to Node.js
