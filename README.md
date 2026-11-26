# Trinity Survey (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what feedback and survey forms are for** and shows **4 working forms**, each with an **owner results dashboard**.

## Home page

- What a feedback form is, with an example: customer scans a QR, rates on their phone, owner sees the dashboard
- Why businesses use them
- Cards for each form (fill it, or open the owner results)
- What every form includes

## The 4 forms

| Form | Made-up business | Shared via |
|---|---|---|
| Restaurant feedback | Spice Route Kitchen | QR code on tables and bills |
| Event feedback | TechFest 2026 | WhatsApp group and email |
| Course feedback | SpeakUp Academy | Link on the last day of the batch |
| Product survey | Pulse (habit app) | In-app link, email, Instagram |

**For the customer:** welcome screen, one question at a time with a progress bar, question types (stars, emoji, 0–10 recommend, single and multiple choice, yes / no, comments), required-answer checks, back and skip, and a thank-you screen.

**For the owner** (`#/<form>/results`, prototype PIN **2026**):

- Responses, average rating, recommend score (NPS) and comment count
- Responses per day for the last 14 days
- A chart for every question and the latest comments
- Export all replies as CSV (opens in Excel)
- QR code for the form, with download and print

Each dashboard is pre-filled with made-up sample replies so it looks real; replies you submit are added on top and saved only in your browser. Nothing is sent anywhere.

## Edit or add a form

All forms are in `src/surveys.ts`: business, colours, questions (`stars`, `emoji`, `nps`, `choice`, `multi`, `yesno`, `text`) and the weights used for sample replies.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:3600.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
