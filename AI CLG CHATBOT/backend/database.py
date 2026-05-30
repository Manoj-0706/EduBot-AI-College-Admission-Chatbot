import sqlite3

conn = sqlite3.connect('../database/admission.db')

cursor = conn.cursor()

cursor.execute('''
CREATE TABLE IF NOT EXISTS students(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT,
course_interest TEXT
)
''')

conn.commit()
conn.close()