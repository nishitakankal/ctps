from pccoe_data import PCCOE_GRADES


def calculate_sgpa(subjects):
    """Calculate SGPA using PCCOE's 10-point grade scale and course credits."""
    if not isinstance(subjects, list) or len(subjects) == 0:
        raise ValueError("Add at least one subject.")

    total_credits = 0.0
    weighted_points = 0.0
    cleaned_subjects = []

    for subject in subjects:
        if not isinstance(subject, dict):
            raise ValueError("Each subject must be a valid subject entry.")

        name = str(subject.get("name", "")).strip()
        credits = float(subject.get("credits", 0))
        grade_point = float(subject.get("grade_point", -1))
        grade_label = str(subject.get("grade_label", "")).strip()

        if not name:
            raise ValueError("Every subject must have a name.")
        if credits <= 0:
            raise ValueError("Subject credits must be greater than zero.")
        if grade_point < 0:
            raise ValueError("Select a letter grade for every subject.")
        if grade_point not in set(PCCOE_GRADES.values()):
            raise ValueError("Use a valid PCCOE grade point (0, 4, 5, 6, 7, 8, 9 or 10).")
        if grade_label and grade_label not in PCCOE_GRADES:
            raise ValueError("Use a valid PCCOE letter grade.")

        # For a selected letter grade, ensure its point matches the official scale.
        if grade_label and PCCOE_GRADES[grade_label] != grade_point:
            raise ValueError("The selected letter grade and grade point do not match.")

        total_credits += credits
        weighted_points += credits * grade_point
        cleaned_subjects.append({
            "course_code": str(subject.get("course_code", "")).strip(),
            "name": name,
            "credits": credits,
            "grade_label": grade_label,
            "grade_point": grade_point
        })

    sgpa = weighted_points / total_credits
    return {
        "sgpa": round(sgpa, 2),
        "total_credits": round(total_credits, 2),
        "weighted_points": round(weighted_points, 4),
        "subjects": cleaned_subjects
    }


def calculate_cgpa(records):
    """Calculate CGPA from all saved course grade points and credits."""
    total_credits = 0.0
    weighted_points = 0.0

    for record in records:
        subjects = record.get("subjects") or []
        if subjects:
            for subject in subjects:
                credits = float(subject.get("credits", 0))
                grade_point = float(subject.get("grade_point", 0))
                total_credits += credits
                weighted_points += credits * grade_point
        else:
            # Backward compatibility with older records that only stored SGPA/credits.
            credits = float(record.get("credits", 0))
            total_credits += credits
            weighted_points += float(record.get("sgpa", 0)) * credits

    if total_credits == 0:
        return 0.0

    return round(weighted_points / total_credits, 2)
