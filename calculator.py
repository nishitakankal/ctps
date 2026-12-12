def calculate_sgpa(subjects):
    """Calculate SGPA using subject credits and grade points."""
    if not isinstance(subjects, list) or len(subjects) == 0:
        raise ValueError("Add at least one subject.")

    total_credits = 0.0
    weighted_points = 0.0
    cleaned_subjects = []

    for subject in subjects:
        name = str(subject.get("name", "")).strip()
        credits = float(subject.get("credits", 0))
        grade_point = float(subject.get("grade_point", -1))

        if not name:
            raise ValueError("Every subject must have a name.")
        if credits <= 0:
            raise ValueError("Subject credits must be greater than zero.")
        if grade_point < 0 or grade_point > 10:
            raise ValueError("Grade points must be between 0 and 10.")

        total_credits += credits
        weighted_points += credits * grade_point
        cleaned_subjects.append({
            "name": name,
            "credits": credits,
            "grade_point": grade_point
        })

    sgpa = weighted_points / total_credits
    return {
        "sgpa": round(sgpa, 2),
        "total_credits": round(total_credits, 2),
        "weighted_points": round(weighted_points, 2),
        "subjects": cleaned_subjects
    }


def calculate_cgpa(records):
    """Calculate credit-weighted CGPA from saved semester records."""
    total_credits = 0.0
    weighted_points = 0.0

    for record in records:
        credits = float(record.get("credits", 0))
        sgpa = float(record.get("sgpa", 0))
        total_credits += credits
        weighted_points += credits * sgpa

    if total_credits == 0:
        return 0.0

    return round(weighted_points / total_credits, 2)
