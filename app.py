from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json
from calculator import calculate_sgpa, calculate_cgpa
from predictor import predict_required_sgpa, simulate_future_sgpa
from analytics import analyse_records

app = Flask(__name__)
DATA_FILE = Path(__file__).parent / "data" / "student_data.json"

def load_records():
    """Read saved semester records from the JSON file."""
    if not DATA_FILE.exists():
        return []
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as file:
            data = json.load(file)
        return data.get("semesters", [])
    except (json.JSONDecodeError, OSError):
        return []

def save_records(records):
    """Write semester records to the JSON file."""
    DATA_FILE.parent.mkdir(exist_ok=True)
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump({"semesters": records}, file, indent=4)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/calculate", methods=["POST"])
def calculate():
    data = request.get_json(silent=True) or {}
    try:
        result = calculate_sgpa(data.get("subjects", []))
        return jsonify({"success": True, **result})
    except ValueError as error:
        return jsonify({"success": False, "error": str(error)}), 400

@app.route("/api/records", methods=["GET", "POST"])
def records():
    if request.method == "GET":
        saved = load_records()
        return jsonify({"success": True, "records": saved, "cgpa": calculate_cgpa(saved)})

    data = request.get_json(silent=True) or {}
    try:
        semester = int(data.get("semester", 0))
        subjects = data.get("subjects", [])
        if semester < 1:
            raise ValueError("Enter a valid semester number.")
        if not subjects:
            raise ValueError("Add at least one subject.")
        result = calculate_sgpa(subjects)
        saved = load_records()
        if any(int(item["semester"]) == semester for item in saved):
            raise ValueError("That semester already exists. Edit or delete it first.")
        record = {
            "semester": semester,
            "sgpa": result["sgpa"],
            "credits": result["total_credits"],
            "weighted_points": result["weighted_points"],
            "subjects": result["subjects"]
        }
        saved.append(record)
        saved.sort(key=lambda item: int(item["semester"]))
        save_records(saved)
        return jsonify({"success": True, "record": record, "records": saved,
                        "cgpa": calculate_cgpa(saved)})
    except (ValueError, TypeError) as error:
        return jsonify({"success": False, "error": str(error)}), 400

@app.route("/api/records/<int:semester>", methods=["PUT", "DELETE"])
def edit_record(semester):
    saved = load_records()
    index = next((i for i, item in enumerate(saved)
                  if int(item["semester"]) == semester), None)
    if index is None:
        return jsonify({"success": False, "error": "Semester record not found."}), 404

    if request.method == "DELETE":
        saved.pop(index)
        save_records(saved)
        return jsonify({"success": True, "records": saved, "cgpa": calculate_cgpa(saved)})

    data = request.get_json(silent=True) or {}
    try:
        subjects = data.get("subjects", [])
        result = calculate_sgpa(subjects)
        new_semester = int(data.get("semester", semester))
        if new_semester != semester and any(int(item["semester"]) == new_semester for item in saved):
            raise ValueError("Another record already uses that semester number.")
        saved[index] = {
            "semester": new_semester,
            "sgpa": result["sgpa"],
            "credits": result["total_credits"],
            "weighted_points": result["weighted_points"],
            "subjects": result["subjects"]
        }
        saved.sort(key=lambda item: int(item["semester"]))
        save_records(saved)
        return jsonify({"success": True, "records": saved, "cgpa": calculate_cgpa(saved)})
    except (ValueError, TypeError) as error:
        return jsonify({"success": False, "error": str(error)}), 400

@app.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True) or {}
    try:
        answer = predict_required_sgpa(
            load_records(),
            float(data.get("target_cgpa", 0)),
            int(data.get("remaining_semesters", 0)),
            float(data.get("credits_per_semester", 0))
        )
        return jsonify({"success": True, **answer})
    except (ValueError, TypeError) as error:
        return jsonify({"success": False, "error": str(error)}), 400

@app.route("/api/simulate", methods=["POST"])
def simulate():
    data = request.get_json(silent=True) or {}
    try:
        answer = simulate_future_sgpa(
            load_records(),
            float(data.get("future_sgpa", 0)),
            float(data.get("future_credits", 0))
        )
        return jsonify({"success": True, **answer})
    except (ValueError, TypeError) as error:
        return jsonify({"success": False, "error": str(error)}), 400

@app.route("/api/analytics", methods=["GET"])
def analytics():
    return jsonify({"success": True, **analyse_records(load_records())})

if __name__ == "__main__":
    app.run(debug=True)
