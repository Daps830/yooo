#!/bin/bash
# Starts a simple static server and opens the site in Google Chrome
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
# serve on port 8000 in background
python3 -m http.server 8000 >/dev/null 2>&1 &
# small delay to let server start
sleep 0.5
open -a "Google Chrome" "http://localhost:8000"
