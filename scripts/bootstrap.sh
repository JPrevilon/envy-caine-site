#!/usr/bin/env bash
set -euo pipefail

printf "\nENVY CAINE site bootstrap\n"
printf "Installing dependencies...\n"
npm install
printf "\nRun locally with:\n  npm run dev\n\nBuild with:\n  npm run build\n\nDeploy with Vercel after connecting the repo.\n"
