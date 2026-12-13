from getpass import getpass

from werkzeug.security import generate_password_hash

from models.user_model import (
    create_user,
    get_user_by_email
)

from utils.validators import validate_registration


def main():

    print("\n===== FOODIE ADMIN CREATION =====\n")

    name = input("Enter admin name: ").strip()

    email = input("Enter admin email: ").strip().lower()

    phone = input("Enter admin phone: ").strip()

    password = getpass("Enter admin password: ")

    confirm_password = getpass("Confirm password: ")

    data = {
        "name": name,
        "email": email,
        "phone": phone,
        "password": password
    }

    errors = validate_registration(data)

    if errors:

        for message in errors.values():
            print(message)

        return

    if password != confirm_password:

        print("Passwords do not match")

        return

    if get_user_by_email(email):

        print("Email already exists")

        return

    password_hash = generate_password_hash(
        password,
        method="scrypt"
    )

    admin_id = create_user(
        name,
        email,
        phone,
        password_hash,
        role="admin"
    )

    print("\nAdmin created successfully!")

    print("Admin ID:", admin_id)

    print("Admin email:", email)


if __name__ == "__main__":

    main()