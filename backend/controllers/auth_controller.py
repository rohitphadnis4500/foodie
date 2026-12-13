from flask import request, jsonify, current_app

from flask_jwt_extended import (
    create_access_token,
    create_refresh_token,
    get_jwt_identity
)

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from mysql.connector import IntegrityError, errorcode

from models.user_model import (
    create_user,
    get_user_by_email,
    get_user_by_id
)

from utils.validators import (
    validate_registration,
    validate_login
)


def public_user(user):

    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "phone": user["phone"],
        "role": user["role"]
    }


# CUSTOMER REGISTRATION

def register():

    try:

        data = request.get_json(silent=True)

        if not isinstance(data, dict):

            return jsonify({
                "success": False,
                "message": "Invalid request body"
            }), 400

        errors = validate_registration(data)

        if errors:

            return jsonify({
                "success": False,
                "message": "Validation failed",
                "errors": errors
            }), 400

        name = data["name"].strip()
        email = data["email"].strip().lower()
        phone = data["phone"].strip()
        password = data["password"]

        existing_user = get_user_by_email(email)

        if existing_user:

            return jsonify({
                "success": False,
                "message": "Email already registered"
            }), 409

        password_hash = generate_password_hash(
            password,
            method="scrypt"
        )

        user_id = create_user(
            name,
            email,
            phone,
            password_hash,
            role="customer"
        )

        return jsonify({
            "success": True,
            "message": "Registration successful",
            "user_id": user_id
        }), 201

    except IntegrityError as error:

        if error.errno == errorcode.ER_DUP_ENTRY:

            return jsonify({
                "success": False,
                "message": "Email already registered"
            }), 409

        current_app.logger.exception("Registration failed")

        return jsonify({
            "success": False,
            "message": "Internal server error"
        }), 500

    except Exception:

        current_app.logger.exception("Registration failed")

        return jsonify({
            "success": False,
            "message": "Internal server error"
        }), 500


# CUSTOMER AND ADMIN LOGIN

def login():

    try:

        data = request.get_json(silent=True)

        if not isinstance(data, dict):

            return jsonify({
                "success": False,
                "message": "Invalid request body"
            }), 400

        errors = validate_login(data)

        if errors:

            return jsonify({
                "success": False,
                "message": "Validation failed",
                "errors": errors
            }), 400

        email = data["email"].strip().lower()
        password = data["password"]
        expected_role = data["role"]

        user = get_user_by_email(email)

        if not user or not check_password_hash(
            user["password_hash"],
            password
        ):

            return jsonify({
                "success": False,
                "message": "Invalid email or password"
            }), 401

        # Verify login role

        if user["role"] != expected_role:

            return jsonify({
                "success": False,
                "message": "This account cannot access this login portal"
            }), 403

        access_token = create_access_token(
            identity=str(user["id"])
        )

        refresh_token = create_refresh_token(
            identity=str(user["id"])
        )

        return jsonify({
            "success": True,
            "message": "Login successful",
            "access_token": access_token,
            "refresh_token": refresh_token,
            "user": public_user(user)
        }), 200

    except Exception:

        current_app.logger.exception("Login failed")

        return jsonify({
            "success": False,
            "message": "Internal server error"
        }), 500


# GET LOGGED-IN USER

def get_current_user():

    user_id = get_jwt_identity()

    user = get_user_by_id(user_id)

    if not user:

        return jsonify({
            "success": False,
            "message": "User not found"
        }), 404

    return jsonify({
        "success": True,
        "user": public_user(user)
    }), 200


# REFRESH ACCESS TOKEN

def refresh():

    user_id = get_jwt_identity()

    user = get_user_by_id(user_id)

    if not user:

        return jsonify({
            "success": False,
            "message": "User not found"
        }), 401

    access_token = create_access_token(
        identity=str(user_id)
    )

    return jsonify({
        "success": True,
        "access_token": access_token
    }), 200


# LOGOUT

def logout():

    return jsonify({
        "success": True,
        "message": "Logout successful"
    }), 200