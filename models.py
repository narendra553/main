"""SQLAlchemy ORM models for the Community Health & Balanced Diet Awareness Portal."""

from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


def utc_now():
    """Return timezone-naive UTC datetime compatible with MySQL DATETIME."""
    return datetime.now(timezone.utc).replace(tzinfo=None)


class User(db.Model):
    """Registered portal user or administrator."""

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(160), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False, default="user")  # 'user' or 'admin'
    created_at = db.Column(db.DateTime, nullable=False, default=utc_now)

    # Personal health & nutrition profile fields
    age = db.Column(db.Integer, nullable=True)
    gender = db.Column(db.String(20), nullable=True)
    height_cm = db.Column(db.Float, nullable=True)
    weight_kg = db.Column(db.Float, nullable=True)
    dietary_preference = db.Column(db.String(60), nullable=True)
    health_goal = db.Column(db.String(80), nullable=True)
    activity_level = db.Column(db.String(40), nullable=True)
    bio = db.Column(db.Text, nullable=True)

    def __repr__(self) -> str:
        return f"<User {self.email} ({self.role})>"


class Nutrition(db.Model):
    """Nutrition guides covering essential nutrient groups and balanced diet concepts."""

    __tablename__ = "nutrition"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    category = db.Column(db.String(80), nullable=False, index=True)
    description = db.Column(db.Text, nullable=False)
    food_sources = db.Column(db.Text, nullable=False)
    image = db.Column(db.String(255), nullable=False, default="images/nutrition-banner.png")

    def __repr__(self) -> str:
        return f"<Nutrition {self.title}>"


class Recipe(db.Model):
    """Healthy meal suggestions and recipes organized by meal category."""

    __tablename__ = "recipes"

    id = db.Column(db.Integer, primary_key=True)
    recipe_name = db.Column(db.String(140), nullable=False)
    ingredients = db.Column(db.Text, nullable=False)
    preparation_steps = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(60), nullable=False, index=True)  # Breakfast, Lunch, Evening Snacks, Dinner
    image = db.Column(db.String(255), nullable=False, default="images/meal-breakfast.png")
    video = db.Column(db.String(255), nullable=True)

    def __repr__(self) -> str:
        return f"<Recipe {self.recipe_name} ({self.category})>"
