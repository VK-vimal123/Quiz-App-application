General Knowledge Quiz

Simple single-page quiz app built with HTML, CSS and JavaScript.

How to run

Option A — Recommended (Python 3):

```powershell
cd 'C:\Users\Admin\vk\quiz-app'
py -3 -m http.server 8000
Start-Process 'http://localhost:8000'
```

Option B — Node (npm):

```powershell
cd 'C:\Users\Admin\vk\quiz-app'
npm start
# or: npx http-server -p 8000
```

Option C — Quick open (no server):

```powershell
Start-Process .\index.html
```

Or use the provided PowerShell helper:

```powershell
cd 'C:\Users\Admin\vk\quiz-app'
./serve.ps1
```

Notes

- 35 multiple-choice general knowledge questions
- Shows one question at a time with Next/Finish button
- Displays a final score and percentage
- Result page shows per-question review with correct/wrong highlights
- Responsive for mobile and desktop

Project files

- `index.html`: App shell and layout
- `style.css`: Styles (card layout, hover, correct/wrong states, result design)
- `script.js`: Quiz logic and rendering
- `test-run.js`: Headless test script to simulate runs
- `serve.ps1`: PowerShell convenience to serve and open browser
- `package.json`: npm scripts for quick `npm start`
- `README.md`: This file

Testing

Run the headless test script to validate the questions and scoring logic:

```powershell
node test-run.js
```

The script prints the number of loaded questions and several example runs (all-correct, all-A, random, mixed).

Running the Quiz

- Open `index.html` directly in your browser (double-click) for a quick run.
- Or use a local server for best parity with browsers:

Note: opening `index.html` directly (file:///) works — a local server is not required for this project because it uses only HTML, CSS and plain JavaScript. Use a local server only when testing features that require HTTP (module imports, fetch requests, service workers, or stricter CORS behavior).

```powershell
npm start
# or
py -3 -m http.server 8000
```

The UI shows a question counter, a countdown timer per question, a progress bar, and a results review at the end.
