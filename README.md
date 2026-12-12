# Gradewise
**Beyond Grades – Track. Predict. Improve.**

A beginner-friendly academic performance tracker built with HTML, CSS, JavaScript, Python and Flask.

## Features
- Credit-based SGPA and CGPA calculator
- Semester record management (add, edit and delete)
- Target CGPA predictor
- What-If future SGPA simulator
- Semester performance analytics with Chart.js
- Daily inspiration using the DummyJSON Quotes API
- JSON file storage and downloadable JSON backup
- Printable academic report

## Requirements
- Python 3.9 or newer
- VS Code (recommended)
- Internet connection for the external quote API and Chart.js CDN

## Run the project in VS Code

1. Extract the ZIP file.
2. Open the extracted `Gradewise` folder in VS Code.
3. Open Terminal → New Terminal.
4. Create a virtual environment (recommended):

   Windows:
   ```bash
   py -m venv .venv
   .venv\Scripts\activate
   ```

   macOS/Linux:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

5. Install Flask:
   ```bash
   pip install -r requirements.txt
   ```

6. Start the application:
   ```bash
   python app.py
   ```

7. Open this address in your browser:
   `http://127.0.0.1:5000`

Keep the terminal running while using the website. Press `Ctrl + C` to stop Flask.

## Grading scale
The default grade-point list in the calculator is:
- O = 10
- A+ = 9
- A = 8
- B+ = 7
- B = 6
- C = 5
- P = 4
- F = 0

This is an editable example scale. Confirm the official grade-point mapping and credit rules used by your college before relying on calculated results.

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
- This is an educational project, not an official university result system.
- The target predictor assumes each remaining semester has the same credits entered by the student.
- The CGPA calculation uses a credit-weighted average of semester SGPAs.
