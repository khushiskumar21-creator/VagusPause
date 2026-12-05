# VagusPause — Pause Before You Panic

**VagusPause** is a lightweight, calm web application built for the **Fraud Shield** challenge to fight AI-powered scams by breaking **"The Hook"** — the first 30 seconds of fear, urgency, and forced secrecy used in fake police, CBI, customs, and "digital arrest" calls.

Designed specifically for people who are scared, rushed, or not tech-savvy (elderly parents, students, and first-time smartphone users), VagusPause uses high-contrast typography, large tap targets, and plain English.

## Features

- **Quick-Tap Emergency Buttons**: Instant answers for the three most common panic triggers:
  - *"Caller says I am under digital arrest"*
  - *"Caller says do not hang up or tell family"*
  - *"Caller threatens police or bank action over a parcel/case"*
- **Type or Paste What the Caller Said**: 100% client-side, deterministic hook detection with zero API keys and zero external data sharing.
- **Instant, Clear Response Card**:
  - **Why this is a red flag**: 3 short, plain-English bullet points.
  - **What to do right now**: Numbered action steps (hang up, do not pay or share OTP/details, talk to a trusted family member, verify through official numbers like **1930** / `cybercrime.gov.in`).
  - **Calm script to read aloud or show someone nearby**: Includes **Read Aloud**, **Copy Script**, and **Show Big Screen** mode for holding up a phone to a family member or neighbor.
- **5-Second Breath Pacer & Larger Text Toggle**: Helps lower panic and improves readability on small screens.
- **Practice & Spot the Hook**: 3 interactive sample scenarios so users and judges can test how VagusPause catches fake CBI parcels, secrecy traps, and AI voice-clone bail scams right away.

## Lightweight & Zero-Dependency

- Pure static HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `app.js`).
- Total project size is well under **100 KB** (far below the 10 MB limit).
- No build step, no `node_modules`, and no secret API keys in client code.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with any static file server (such as GitHub Pages, Netlify, or `npx serve`).
