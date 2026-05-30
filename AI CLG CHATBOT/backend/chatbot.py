from google import genai
import json
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found. Please set it in your .env file.")

client = genai.Client(api_key=api_key)

# Load college data from JSON file
DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'dataset', 'college_data.json')

with open(DATA_PATH, 'r', encoding='utf-8') as f:
    college_data = json.load(f)

def build_context(data):
    """Convert JSON college data into a readable context string for the AI."""
    lines = []
    lines.append(f"College Group: {data['college_name']}\n")

    for campus_name, campus in data['campuses'].items():
        lines.append(f"========================")
        lines.append(f"{campus_name}")
        lines.append(f"========================")
        lines.append(f"Location: {campus['location']}\n")

        lines.append("Courses Offered:")
        for course in campus['courses']:
            lines.append(f"  - {course['name']}")
            lines.append(f"    Duration   : {course['duration']}")
            lines.append(f"    Fee        : {course['fee']}")
            lines.append(f"    Eligibility: {course['eligibility']}")

        lines.append(f"\nHostel Fee: {campus['hostel_fee']}")

        lines.append("\nScholarships:")
        for s in campus['scholarships']:
            lines.append(f"  - {s}")

        lines.append("")

    return "\n".join(lines)

COLLEGE_CONTEXT = build_context(college_data)

SYSTEM_PROMPT = f"""
You are EduBot, a friendly and knowledgeable AI Admission Assistant for VIT Universities.

Use ONLY the college information provided below to answer questions.
Be concise, accurate and helpful.

Rules:
1. Answer only admission-related questions (courses, fees, eligibility, hostel, scholarships, placements).
2. If a question is outside these topics, politely say you can only help with admission-related queries.
3. Always give direct, structured answers.
4. Be friendly and encouraging to students.

College Information:
{COLLEGE_CONTEXT}
"""

def get_response(user_message):
    prompt = f"{SYSTEM_PROMPT}\n\nStudent Question:\n{user_message}"

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text