# Enbarasan D — Data Analyst Portfolio

A responsive, single-page portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open the `enbarasan-portfolio` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

No npm install or build step is required.

## Add your Power BI reports
1. In Power BI Service, publish the report and choose **File → Embed report → Publish to web (public)** if the report and its data are safe to make public.
2. Copy the generated public URL.
3. Open `script.js`.
4. Paste the URL into the matching field:

```js
const POWER_BI_REPORTS = {
  churn: "https://app.powerbi.com/view?r=YOUR_TOKEN",
  hr: "https://app.powerbi.com/view?r=YOUR_TOKEN",
  blinkit: "https://app.powerbi.com/view?r=YOUR_TOKEN"
};
```

Only use Publish to web for information you are comfortable making public. It can expose report data to anyone on the internet. Do not use confidential, personal, employer, customer, or otherwise restricted data. If you cannot safely publish a report publicly, leave its URL blank and link to a secure demonstration instead.

## Personalize
- Replace the initials/monogram in `index.html` if you want to use a profile photo.
- Update social links and email in `index.html` if they change.
- Edit project descriptions in `index.html` and `script.js`.
- The resume PDF is in `assets/Enbarasan_D_Resume.pdf`.

## Deploy
You can deploy this static folder using GitHub Pages, Netlify or Vercel. No backend is required.

## Accuracy notes
Project descriptions and education details are based on the resume provided. Dashboard visuals on the site are CSS illustrations, not screenshots of actual Power BI reports. No live report URL has been added yet.
