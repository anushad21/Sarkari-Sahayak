# Sarkari Sahayak 🇮🇳

An AI assistant that helps Indian citizens find government schemes they are eligible for, explained in simple words in their own language.

Live demo: https://sarkari-sahayak-qtvj.vercel.app/

The Problem:
Billions in government benefits (pensions, insurance, health cover) go unclaimed because people don't know the schemes exist or find the application process confusing, especially gig workers and rural citizens.

What It Does:
Enter your age, occupation, state, income and preferred language, and the app shows the schemes you qualify for. Each one comes with why you're eligible, the benefit, the documents needed, and the official link to apply. Available in English, Hindi, Marathi, Tamil, Telugu, Bengali, Kannada and Gujarati.

How It Works:
- Rule-based eligibility: fixed rules decide who qualifies, so results are the same in every language.
- AI explanations: Sarvam-105B explains only the matched schemes in the user's language.
- No made-up schemes: the model can only use schemes from our curated list.

Tech Stack:
Next.js, Tailwind CSS, Sarvam-105B, Vercel

Future Scope:
Voice input and spoken results, ID document checks, grievance routing to official portals, and state-level schemes.

Disclaimer:
For information only. Please confirm eligibility on the official government portal before applying.
