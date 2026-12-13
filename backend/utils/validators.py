import re


def validate_registration(data):

    errors = {}

    name = data.get("name", "")
    email = data.get("email", "")
    phone = data.get("phone", "")
    password = data.get("password", "")

    if not isinstance(name, str) or not (
        2 <= len(name.strip()) <= 100
    ):
        errors["name"] = "Name must contain 2 to 100 characters"

    if (
        not isinstance(email, str)
        or len(email.strip()) > 150
        or not re.fullmatch(
            r"[^@\s]+@[^@\s]+\.[^@\s]+",
            email.strip()
        )
    ):
        errors["email"] = "Enter a valid email address"

    if (
        not isinstance(phone, str)
        or not re.fullmatch(r"[6-9][0-9]{9}", phone.strip())
    ):
        errors["phone"] = "Enter a valid 10-digit mobile number"

    if (
        not isinstance(password, str)
        or not 8 <= len(password) <= 128
    ):
        errors["password"] = "Password must contain 8 to 128 characters"

    return errors


def validate_login(data):

    errors = {}

    email = data.get("email", "")
    password = data.get("password", "")
    role = data.get("role")

    if (
        not isinstance(email, str)
        or not email.strip()
        or len(email.strip()) > 150
    ):
        errors["email"] = "Enter a valid email address"

    if (
        not isinstance(password, str)
        or not password
        or len(password) > 128
    ):
        errors["password"] = "Enter a valid password"

    if role not in ("customer", "admin"):
        errors["role"] = "Invalid login role"

    return errors