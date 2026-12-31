# VEX

An international social-entertainment platform concept built as a dependency-free web demo.

## Run locally

Serve this directory with any static file server, then open its `index.html`. The main page has interactive daily missions, a player card, and a sample leaderboard. Community figures and leaderboard entries are illustrative demo data.

The direct-entry prototype is at `access.html`. Its three trial prompts and answers are intentionally blank until the VEX questions are supplied. Add them to the `trials` array in `access.js`.

## Demo limitations

Player names, mission progress, and points are stored in the current browser only. There is no server-side registration, shared profile database, or cross-device leaderboard yet. The access page is a visual prototype, not an authentication boundary: its client-side answers must not be used to protect real accounts or private data. A production VEX release needs a backend for account sessions, challenge validation, profiles, and rankings.
