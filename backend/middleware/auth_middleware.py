from functools import wraps

from flask import jsonify

from flask_jwt_extended import (
    verify_jwt_in_request,
    get_jwt_identity
)

from models.user_model import get_user_by_id


def role_required(*allowed_roles):

    def decorator(function):

        @wraps(function)
        def wrapper(*args, **kwargs):

            verify_jwt_in_request()

            user_id = get_jwt_identity()

            user = get_user_by_id(user_id)

            if not user:

                return jsonify({
                    "success": False,
                    "message": "User not found"
                }), 401

            if user["role"] not in allowed_roles:

                return jsonify({
                    "success": False,
                    "message": "Access denied"
                }), 403

            return function(*args, **kwargs)

        return wrapper

    return decorator


def admin_required(function):

    return role_required("admin")(function)


def customer_required(function):

    return role_required("customer")(function)