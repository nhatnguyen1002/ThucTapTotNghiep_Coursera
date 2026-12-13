# Coursera Clone

## Run locally

In a VS Code PowerShell terminal, run:

```powershell
cd D:\Coursera
python server.py
```

Keep that terminal open while using the app, then open `http://127.0.0.1:5500/index.html`. The first run creates `data/accounts.sqlite3` automatically. The database stores registered accounts, login sessions, and the course catalog; passwords are stored as salted scrypt hashes. HTML, CSS, and JavaScript files are not cached by the local server, so a page reload picks up the latest code. Do not use Go Live for the full app because it does not run the Python API.

Use the **Log in** button to sign in or **Join for Free** to create an account. This built-in server is for local development and is not intended for public production hosting.

Run only one server instance on port 5500 at a time. To stop a server started in the current terminal, press **Ctrl+C** there. If `python server.py` reports that port 5500 is already in use, find the process first:

```powershell
Get-NetTCPConnection -LocalPort 5500 -State Listen |
  Select-Object LocalAddress, LocalPort, OwningProcess
Get-CimInstance Win32_Process -Filter "ProcessId=PID_HIEN_RA" |
  Select-Object ProcessId, Name, CommandLine
```

Only if the command line confirms that the process is this project's `python server.py`, stop that exact process:

```powershell
Stop-Process -Id PID_HIEN_RA
```

Then run `python server.py` again. Do not stop `Code.exe` or unrelated Python processes. Run the built-in server tests with `python -m unittest discover -s tests -v`.

## Deploy with GitHub Pages and a Python API

GitHub Pages hosts the static HTML/CSS/JavaScript and video assets; it does not run
`server.py`. The login, session, and SQLite-backed course search therefore need a
separate Python service. This repository includes a GitHub Pages workflow and a
Render Blueprint for that API.

1. Push the repository, including `.github/workflows/deploy-pages.yml` and
   `render.yaml`, to the `main` branch.
2. In Render, create a **Blueprint** from this GitHub repository and deploy the
   `thuctaptotnghiep-coursera-api` service defined by `render.yaml`. The service
   exposes `/api/health`; wait until it reports `{"status":"ok"}`. The Blueprint
   uses a Starter web service and a 1 GB persistent disk for SQLite, which may
   incur charges according to Render's current pricing.
3. Copy the service's HTTPS URL, such as `https://your-service.onrender.com`.
4. In GitHub, open **Settings → Pages** and set the build/deployment source to
   **GitHub Actions**.
5. In **Settings → Secrets and variables → Actions → Variables**, add
   `API_BASE_URL` with the full HTTPS Render URL (no trailing slash).
6. In **Actions**, run **Deploy static site to GitHub Pages**. Later pushes to
   HTML, CSS, JavaScript, or `assets/` redeploy the site automatically.
7. Open `https://nhatnguyen1002.github.io/ThucTapTotNghiep_Coursera/`. Confirm
   the Render `/api/health` URL returns `{"status":"ok"}`, then test course search
   and account registration/login.

The API restricts cross-origin requests to the repository's GitHub Pages origin.
If you change the repository owner or use a custom Pages domain, update
`CORS_ALLOWED_ORIGINS` in `render.yaml` to the exact frontend origin (scheme and
host only), redeploy the Render service, and run the Pages workflow again.
Cross-site session cookies require HTTPS and `SameSite=None`; browser privacy
settings that block third-party cookies can prevent login sessions from
persisting. A custom domain for both frontend and API, or serving the frontend
and API from one origin, avoids that limitation.

The `data/` directory remains ignored and should not be committed. The Render
persistent disk keeps registered accounts across deployments; it is not a
substitute for a production database backup strategy. GitHub Pages receives only
the HTML, CSS, JavaScript, and assets; it does not publish the Python server or
SQLite database.

## Course catalog

The individual learning page displays nine featured programs. Select a course card to open its local detail page; detail pages share one responsive template and use a course ID in the URL, for example:

```text
http://127.0.0.1:5500/course.html?id=google-data-analytics
```

Course detail content and catalog groupings are maintained in `js/courses.js`. Searchable course records are seeded into SQLite from `COURSE_CATALOG` in `server.py` at startup; add a new course to both places so it appears in the catalog and search results.

The header search displays up to six course-title suggestions from the SQLite `courses` table while you type. It matches Vietnamese and official course titles, with or without Vietnamese accents; select a suggestion to open that course's detail page. The nine project courses are synchronized into the database when the server starts, and the search endpoint is `GET /api/courses?q=...`.

## Learning experiences

Open the Google Data Analytics or Google AI certificate detail page and select **Bắt đầu học chứng chỉ** to enter its learning experience. The Google Data Analytics course has eight modules; Google AI has four modules covering generative AI and Gemini, prompt engineering, responsible AI and security, and Google AI Studio. Google AI includes a five-question final quiz.

The Vietnamese Google AI lessons and review questions are adapted from the user-provided Word curriculum. Lesson completion is stored separately for each course in this browser's local storage; it is not synchronized to the account or another device. These are educational simulations for this project and do not award an official Google or Coursera certificate.

The IBM Data Analyst detail page also links to an 11-module learning path at `learn-ibm.html`. Its lessons cover the supplied roadmap: analytics foundations, Excel, Cognos, Python projects, SQL, data analysis and visualization, Capstone, generative AI, and career preparation. IBM learning progress is stored separately in this browser; this project simulation does not award an official IBM or Coursera certificate.

The Google AI for Healthcare specialization has a separate four-week learning path at `learn-healthcare.html`, based on the user-provided curriculum. It covers responsible AI use, privacy, R-C-T-F prompts, administrative and patient-education drafts, healthcare data and imaging, risk-model evaluation, and a simulated Capstone. All examples are educational and use no real patient data; the material is not clinical advice and does not award an official Google or Coursera credential.

The IBM Enterprise AI Transformation and Consulting course links to `learn-ibm-enterprise-ai.html`. It has five modules based on the supplied Word curriculum: IBM Garage consulting, AI maturity and data strategy, watsonx and RAG architecture, AI governance and compliance, and TCO/ROI, rollout, and change management. The course includes four case labs, a manufacturing transformation Capstone, review quizzes, and browser-local progress. Product and legal claims are educational summaries that should be verified against current vendor documentation and applicable law; the simulation does not award an official IBM or Coursera credential.

The Microsoft Excel for Beginners course links to `learn-excel.html` and follows the supplied four-week Vietnamese curriculum: workbook basics and data entry; formulas, references, and essential functions; lookups, text and date cleanup; and sorting, validation, charts, and PivotTable. It includes a weekly practice project, lesson quizzes, a 10-question final assessment, and browser-local progress. The course is an educational simulation and does not award an official Microsoft or Coursera credential.

The Generative AI for Growth Marketing specialization links to `learn-growth-marketing.html` and follows the supplied six-module curriculum: AARRR and responsible GenAI use; CO-STAR and brand voice; ICP/JTBD and Voice of Customer research; multimedia creative testing; marketing automation and GEO; and growth metrics with a 30-day Capstone. It includes 18 lessons, guided labs, lesson quizzes, five-question module reviews, a 10-question final quiz, and browser-local progress. The Capstone is an educational portfolio exercise and does not award an official Coursera credential or guarantee campaign performance.
