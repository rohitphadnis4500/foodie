from flask import Blueprint, jsonify

from flask_jwt_extended import jwt_required

from controllers.auth_controller import (
    register,
    login,
    get_current_user,
    refresh,
    logout
)

from middleware.auth_middleware import admin_required


auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)


admin_bp = Blueprint(
    "admin",
    __name__,
    url_prefix="/api/admin"
)


@auth_bp.route("/register", methods=["POST"])
def register_route():

    return register()


@auth_bp.route("/login", methods=["POST"])
def login_route():

    return login()


@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def current_user_route():

    return get_current_user()


@auth_bp.route("/refresh", methods=["POST"])
@jwt_required(refresh=True)
def refresh_route():

    return refresh()


@auth_bp.route("/logout", methods=["POST"])
@jwt_required()
def logout_route():

    return logout()


@admin_bp.route("/check", methods=["GET"])
@admin_required
def admin_check():

    return jsonify({
        "success": True,
        "message": "Admin access granted"
    }), 200