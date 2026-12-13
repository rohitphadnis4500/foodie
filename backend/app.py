from flask import Flask, jsonify

from flask_cors import CORS

from flask_jwt_extended import JWTManager

from config.config import Config

from config.db import test_db_connection

from routes.auth_routes import auth_bp, admin_bp


def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    if not app.config.get("JWT_SECRET_KEY"):

        raise RuntimeError(
            "JWT_SECRET_KEY is missing from .env"
        )

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": [Config.FRONTEND_URL]
            }
        }
    )

    jwt = JWTManager(app)

    # Register blueprints

    app.register_blueprint(auth_bp)

    app.register_blueprint(admin_bp)

    # JWT error handlers

    @jwt.unauthorized_loader
    def missing_token(reason):

        return jsonify({
            "success": False,
            "message": "Authentication required"
        }), 401

    @jwt.invalid_token_loader
    def invalid_token(reason):

        return jsonify({
            "success": False,
            "message": "Invalid authentication token"
        }), 401

    @jwt.expired_token_loader
    def expired_token(jwt_header, jwt_payload):

        return jsonify({
            "success": False,
            "message": "Authentication token expired"
        }), 401

    # Home route

    @app.route("/")
    def home():

        return jsonify({
            "message": "Foodie Flask API is running"
        })

    # Health check

    @app.route("/api/health", methods=["GET"])
    def health():

        database_connected = test_db_connection()

        return jsonify({
            "success": database_connected,
            "backend": "connected",
            "database": (
                "connected"
                if database_connected
                else "disconnected"
            ),
            "message": (
                "Flask and MySQL connected successfully"
                if database_connected
                else "Database connection failed"
            )
        }), 200 if database_connected else 503

    return app