from calculator import calculate_cgpa


def _completed_totals(records):
    credits = 0.0
    points = 0.0
    for item in records:
        subjects = item.get("subjects") or []
        if subjects:
            for subject in subjects:
                course_credits = float(subject.get("credits", 0))
                credits += course_credits
                points += course_credits * float(subject.get("grade_point", 0))
        else:
            course_credits = float(item.get("credits", 0))
            credits += course_credits
            points += float(item.get("sgpa", 0)) * course_credits
    return credits, points


def predict_required_sgpa(records, target_cgpa, remaining_semesters, credits_per_semester):
    """Estimate equal average SGPA needed across remaining semesters."""
    if not 0 < target_cgpa <= 10:
        raise ValueError("Target CGPA must be greater than 0 and at most 10.")
    if remaining_semesters < 1:
        raise ValueError("Remaining semesters must be at least 1.")
    if credits_per_semester <= 0:
        raise ValueError("Credits per semester must be greater than zero.")
    if not records:
        raise ValueError("Add at least one completed semester before predicting.")

    completed_credits, completed_points = _completed_totals(records)
    future_credits = remaining_semesters * credits_per_semester
    total_credits = completed_credits + future_credits
    required = ((target_cgpa * total_credits) - completed_points) / future_credits

    if required > 10:
        status = "Your target is not mathematically reachable with the remaining credits."
    elif required <= 0:
        status = "You have already reached or exceeded this target."
    else:
        status = "This is the average SGPA needed in each remaining semester."

    return {
        "current_cgpa": calculate_cgpa(records),
        "required_sgpa": round(required, 2),
        "status": status,
        "reachable": 0 < required <= 10,
        "remaining_credits": round(future_credits, 2)
    }


def simulate_future_sgpa(records, future_sgpa, future_credits):
    """Show projected CGPA after one hypothetical semester."""
    if not 0 <= future_sgpa <= 10:
        raise ValueError("Future SGPA must be between 0 and 10.")
    if future_credits <= 0:
        raise ValueError("Future semester credits must be greater than zero.")

    old_credits, old_points = _completed_totals(records)
    if old_credits + future_credits <= 0:
        raise ValueError("Enter valid semester credits.")

    new_cgpa = (old_points + future_sgpa * future_credits) / (old_credits + future_credits)

    return {
        "current_cgpa": calculate_cgpa(records),
        "future_sgpa": round(future_sgpa, 2),
        "predicted_cgpa": round(new_cgpa, 2)
    }
