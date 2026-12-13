from config.db import get_db_connection


def create_user(name, email, phone, password_hash,
                role="customer"):

    connection = get_db_connection()
    cursor = connection.cursor()

    try:

        query = """
            INSERT INTO users
            (name, email, phone, password_hash, role)
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(
            query,
            (name, email, phone, password_hash, role)
        )

        connection.commit()

        return cursor.lastrowid

    except Exception:

        connection.rollback()
        raise

    finally:

        cursor.close()
        connection.close()


def get_user_by_email(email):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        query = """
            SELECT id, name, email, phone,
                   password_hash, role, created_at
            FROM users
            WHERE email = %s
        """

        cursor.execute(query, (email,))

        return cursor.fetchone()

    finally:

        cursor.close()
        connection.close()


def get_user_by_id(user_id):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        query = """
            SELECT id, name, email, phone,
                   role, created_at
            FROM users
            WHERE id = %s
        """

        cursor.execute(query, (user_id,))

        return cursor.fetchone()

    finally:

        cursor.close()
        connection.close()