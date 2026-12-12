from calculator import calculate_cgpa


def analyse_records(records):
    """Prepare simple statistics for the dashboard."""
    if not records:
        return {
            "cgpa": 0,
            "total_semesters": 0,
            "highest_sgpa": 0,
            "lowest_sgpa": 0,
            "average_sgpa": 0,
            "labels": [],
            "values": []
        }

    values = [float(item.get("sgpa", 0)) for item in records]
    return {
        "cgpa": calculate_cgpa(records),
        "total_semesters": len(records),
        "highest_sgpa": round(max(values), 2),
        "lowest_sgpa": round(min(values), 2),
        "average_sgpa": round(sum(values) / len(values), 2),
        "labels": ["Sem " + str(item["semester"]) for item in records],
        "values": values
    }
