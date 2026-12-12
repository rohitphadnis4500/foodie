
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config.config import Config
from config.db import test_db_connection


def create_app():

    app = Flask(__name__)

    # Load application configuration
    app.config.from_object(Config)

    # Ensure JWT secret is configured
    if not app.config.get("JWT_SECRET_KEY"):
        raise RuntimeError("JWT_SECRET_KEY is not configured")

    # Enable frontend-backend communication
    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": [Config.FRONTEND_URL]
            }
        }
    )

    # Initialize JWT authentication
    JWTManager(app)


    # Root Route
    @app.route("/", methods=["GET"])
    def home():

        return jsonify({
            "success": True,
            "message": "Welcome to Foodie Backend"
        }), 200


    # Health Check API
    @app.route("/api/health", methods=["GET"])
    def health_check():

        database_connected = test_db_connection()

        if database_connected:

            return jsonify({
                "success": True,
                "message": "Flask and MySQL connected successfully",
                "backend": "connected",
                "database": "connected"
            }), 200

        return jsonify({
            "success": False,
            "message": "Database connection failed",
            "backend": "connected",
            "database": "disconnected"
        }), 503


    return app
