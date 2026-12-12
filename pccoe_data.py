"""PCCOE First Year Computer Engineering curriculum (AY 2026-27, Regulations 2026).

Source: Official PCCOE FY B.Tech Computer Engineering syllabus booklet,
effective AY 2026-27, curriculum structure pages 7-8.
"""
PCCOE_GRADES = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "P": 4,
    "F": 0,
    "Ab": 0,
}

SEMESTER_TEMPLATES = {
    1: [
        {"course_code": "BSH31BS01", "name": "Linear Algebra & Univariate Calculus", "credits": 2},
        {"course_code": "BSH31BS02", "name": "Linear Algebra & Univariate Calculus Laboratory", "credits": 1},
        {"course_code": "BSH31BS03", "name": "Engineering Physics", "credits": 3},
        {"course_code": "BSH31BS04", "name": "Engineering Physics Laboratory", "credits": 1},
        {"course_code": "BCE31ES01", "name": "Computational Thinking & Problem Solving", "credits": 3},
        {"course_code": "BCE31ES02", "name": "Digital Electronics & Computer Organization", "credits": 4},
        {"course_code": "BCE31VS01", "name": "Web Development Laboratory", "credits": 2},
        {"course_code": "BSH31VE01", "name": "Constitution of India", "credits": 2},
        {"course_code": "BSH31AE01", "name": "Communicative English", "credits": 1},
        {"course_code": "BSH31CC01", "name": "Life Skills 1", "credits": 1},
    ],
    2: [
        {"course_code": "BSH32BS12", "name": "Multivariate Calculus", "credits": 2},
        {"course_code": "BSH32BS13", "name": "Multivariate Calculus Laboratory", "credits": 1},
        {"course_code": "BSH32BS09", "name": "Engineering Chemistry", "credits": 3},
        {"course_code": "BSH32BS10", "name": "Engineering Chemistry Laboratory", "credits": 1},
        {"course_code": "BCE32ES01", "name": "Object Oriented Programming", "credits": 3},
        {"course_code": "BCE32ES02", "name": "Discrete Mathematics", "credits": 2},
        {"course_code": "BCE32PC01", "name": "Data Exploration and Visualization Laboratory", "credits": 2},
        {"course_code": "BSH32VE02", "name": "Universal Human Values", "credits": 2},
        {"course_code": "BSH32AE02/03/04/05", "name": "Professional English / German / Japanese / Business Story Telling", "credits": 1},
        {"course_code": "BSH32IK02", "name": "Indian Knowledge System", "credits": 2},
        {"course_code": "BSH32CC02", "name": "Life Skills 2", "credits": 1},
    ],
}
