
import mysql.connector

from config.config import Config


def get_db_connection():

    connection = mysql.connector.connect(
        host=Config.DB_HOST,
        port=Config.DB_PORT,
        user=Config.DB_USER,
        password=Config.DB_PASSWORD,
        database=Config.DB_NAME
    )

    return connection


def test_db_connection():

    connection = None
    cursor = None

    try:

        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT 1")
        cursor.fetchone()

        return True

    except mysql.connector.Error as error:

        print("Database connection error:", error)

        return False

    finally:

        if cursor is not None:
            cursor.close()

        if connection is not None:
            connection.close()


if __name__ == "__main__":

    if test_db_connection():
        print("MySQL connected successfully!")

    else:
        print("MySQL connection failed!")
