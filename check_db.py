import sqlite3
import os

def check_tables():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(script_dir, 'database.db')
    print(f"Checking database at: {db_path}")
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        print('Tables in database.db:')
        for table in tables:
            print(f"- {table[0]}")
            # Also show schema for each table
            cursor.execute(f"PRAGMA table_info({table[0]})")
            columns = cursor.fetchall()
            print(f"  Columns: {[col[1] for col in columns]}")
        conn.close()
    except Exception as e:
        print(f"Error accessing database: {e}")

if __name__ == '__main__':
    check_tables()
