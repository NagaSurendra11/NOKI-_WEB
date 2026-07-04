# import sys
# import whisper

# if len(sys.argv) < 2:
#     print("Usage: python transcriber.py <audio_file>", file=sys.stderr)
#     sys.exit(1)

# audio_path = sys.argv[1]

# try:
#     model = whisper.load_model("medium")  # You can use "small", "medium", "large" etc.
#     print("Model loaded", file=sys.stderr)

#     # Transcribe
#     result = model.transcribe(audio_path, language="en")
#     print(result["text"])  # <- This gets returned to Node.js via stdout

# except Exception as e:
#     print(f"Error: {str(e)}", file=sys.stderr)
#     sys.exit(1)" 

# import whisper
# import sys

# audio_file = sys.argv[1]

# model = whisper.load_model("medium")  
# result = model.transcribe(audio_file, language="en") # Use "en" for English, "es" for Spanish

# print(result["text"])

import sys
import whisper

try:
    model = whisper.load_model("tiny")  # or "small" or your preferred size
    audio_path = sys.argv[1]  # Get file path from Node.js
    print(f"Transcribing: {audio_path}", file=sys.stderr)  # Debug to stderr

    result = model.transcribe(audio_path, language="en")
    print(result['text'])  # Output transcript to stdout for Node.js to catch

except Exception as e:
    print(f"Error during transcription: {e}", file=sys.stderr)  # send to stderr
    sys.exit(1)  # Exit with error code for Node.js
