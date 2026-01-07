#!/bin/bash
echo "Testing OpenSubtitles API..."
curl -s -w "\nHTTP_CODE: %{http_code}\n" \
  "https://api.opensubtitles.com/api/v1/subtitles?query=Matrix&type=movie" \
  -H "Api-Key: EfqAqS5u05cfmmjTHMvCibux9twdKlw8" \
  -H "User-Agent: IPTVPlayer v1.0.0" \
  -H "Content-Type: application/json" \
  | head -100



