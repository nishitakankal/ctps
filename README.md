# Gradewise
**Beyond Grades – Track. Predict. Improve.**

A beginner-friendly academic performance tracker built with HTML, CSS, JavaScript, Python and Flask, configured with the official PCCOE FY B.Tech Computer Engineering curriculum for AY 2026-27.

## Features
- PCCOE 10-point letter-grade scale
- Credit-based SGPA and CGPA calculator
- One-click subject and credit templates for PCCOE FY Computer Engineering Semesters I and II
- Semester record management (add, edit and delete)
- Target CGPA predictor and what-if simulator
- Semester performance analytics with Chart.js
- Daily inspiration using the DummyJSON Quotes API
- JSON file storage, downloadable JSON backup and printable report

## PCCOE academic configuration

The project uses the official **First Year B.Tech Computer Engineering, Regulations 2026, effective AY 2026-27** curriculum.

### Letter grades and grade points

| Letter grade | Grade point |
|---|---:|
| O | 10 |
| A+ | 9 |
| A | 8 |
| B+ | 7 |
| B | 6 |
| C | 5 |
| P | 4 |
| F | 0 |
| Ab | 0 |

PCCOE's B.Tech Rules & Regulations V2.4 state that relative grading is implemented generally. From AY 2026-27, absolute grading applies to a course when 30 or fewer students are registered in that course. For those courses, the official percentage bands are:

| Performance | Grade | Grade point |
|---|---|---:|
| 90–100% | O | 10 |
| 80–89% | A+ | 9 |
| 70–79% | A | 8 |
| 60–69% | B+ | 7 |
| 50–59% | B | 6 |
| 45–49% | C | 5 |
| 40–44% | P | 4 |
| Below 40% | F | 0 |
| Absent | Ab | 0 |

For relative grading, enter the letter grade awarded on the official result/grade card. The app does not attempt to predict relative grades from marks. For absolute-graded courses, use the official percentage bands above and select the resulting grade.

### Semester I — 20 credits

| Course | Code | Credits |
|---|---|---:|
| Linear Algebra & Univariate Calculus | BSH31BS01 | 2 |
| Linear Algebra & Univariate Calculus Laboratory | BSH31BS02 | 1 |
| Engineering Physics | BSH31BS03 | 3 |
| Engineering Physics Laboratory | BSH31BS04 | 1 |
| Computational Thinking & Problem Solving | BCE31ES01 | 3 |
| Digital Electronics & Computer Organization | BCE31ES02 | 4 |
| Web Development Laboratory | BCE31VS01 | 2 |
| Constitution of India | BSH31VE01 | 2 |
| Communicative English | BSH31AE01 | 1 |
| Life Skills 1 | BSH31CC01 | 1 |

### Semester II — 20 credits

| Course | Code | Credits |
|---|---|---:|
| Multivariate Calculus | BSH32BS12 | 2 |
| Multivariate Calculus Laboratory | BSH32BS13 | 1 |
| Engineering Chemistry | BSH32BS09 | 3 |
| Engineering Chemistry Laboratory | BSH32BS10 | 1 |
| Object Oriented Programming | BCE32ES01 | 3 |
| Discrete Mathematics | BCE32ES02 | 2 |
| Data Exploration and Visualization Laboratory | BCE32PC01 | 2 |
| Universal Human Values | BSH32VE02 | 2 |
| Professional English / German / Japanese / Business Story Telling | BSH32AE02/03/04/05 | 1 |
| Indian Knowledge System | BSH32IK02 | 2 |
| Life Skills 2 | BSH32CC02 | 1 |

### Calculation

SGPA = Σ (Course Credits × Grade Points) ÷ Total Semester Credits.

CGPA is calculated as the credit-weighted average of all course grade points across completed semesters. The app uses saved course-level grades and credits for this calculation rather than averaging rounded SGPA values.

## Official PCCOE sources

1. [B.Tech Rules & Regulations V2.4](https://www.pccoepune.com/pdf/RR/B.Tech-R%26R-V2.4.pdf) — grading scale, relative/absolute grading policy and SGPA/CGPA rules (effective AY 2026-27).
2. [FY B.Tech Computer Engineering Syllabus, AY 2026-27](https://fe.pccoepune.com/AY/26-27/FY-B.Tech-Computer-Engineering.pdf) — Regulations 2026 curriculum and semester-wise course credits.
3. [PCCOE Rules & Regulations page](https://www.pccoepune.com/rules-and-regulations.php).

## Requirements
- Python 3.9 or newer
- Flask (install using `python -m pip install -r requirements.txt`)
- VS Code (recommended)
- Internet connection for the external quote API and Chart.js CDN

## Run the project in VS Code

1. Extract the ZIP file.
2. Open the extracted `Gradewise` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install dependencies:
   ```powershell
   python -m pip install -r requirements.txt
   ```
5. Start the application:
   ```powershell
   python app.py
   ```
6. Open `http://127.0.0.1:5000` in your browser.

If the `python` command is not recognised on Windows, use the full path to your Python executable:
```powershell
& "C:\Users\YOUR-USER\AppData\Local\Python\pythoncore-3.15-64\python.exe" -m pip install -r requirements.txt
& "C:\Users\YOUR-USER\AppData\Local\Python\pythoncore-3.15-64\python.exe" app.py
```
Keep the terminal running while using the website. Press `Ctrl + C` to stop Flask.

## Data storage
Semester records are stored in `data/student_data.json`. Keep a backup before manually editing this file. Do not run multiple copies of the app against the same JSON file at the same time.

## API endpoints
- `POST /api/calculate`
- `GET /api/records`
- `POST /api/records`
- `PUT /api/records/<semester>`
- `DELETE /api/records/<semester>`
- `POST /api/predict`
- `POST /api/simulate`
- `GET /api/analytics`

The frontend uses JavaScript `fetch()` to send and receive JSON. The Daily Inspiration card calls the public DummyJSON Quotes API directly from the browser.

## Notes
- This is an educational project, not an official PCCOE result system.
- Always follow the grade and credit details on your official PCCOE result/grade card if they differ from the preset.
- The target predictor assumes each remaining semester has the same credits entered by the student.
