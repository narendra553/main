"""Flask application entry point for the Community Health & Balanced Diet Awareness Portal."""

import csv
import io
import re
import secrets
from collections import Counter
from functools import wraps

from flask import (
    Flask,
    Response,
    abort,
    flash,
    redirect,
    render_template,
    request,
    session,
    url_for,
)
from sqlalchemy import inspect, text
from werkzeug.security import check_password_hash, generate_password_hash

from config import Config
from models import Nutrition, Recipe, User, db
from seed import seed_initial_data

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

HEALTH_TIPS = [
    "Fill half of every meal plate with colorful seasonal vegetables and whole fruits.",
    "Drink 8+ glasses of plain water daily and replace sugary sodas with infused water or buttermilk.",
    "Choose whole grains such as whole-wheat roti, brown rice, oats, and millets over refined flour.",
    "Pair plant-based iron (spinach, lentils) with Vitamin C (lemon, tomatoes) for better absorption.",
    "Aim for at least 30 minutes of brisk walking, cycling, or yoga 5 days a week.",
    "Keep daily salt intake below 5 grams (about 1 teaspoon) by flavoring dishes with herbs and spices.",
]

FITNESS_TIPS = [
    {
        "title": "150 Minutes Weekly Cardio",
        "detail": "Aim for 30 minutes of brisk walking, cycling, swimming, or dancing at least 5 days a week.",
    },
    {
        "title": "Strength & Posture Twice Weekly",
        "detail": "Include bodyweight squats, wall push-ups, or resistance bands 2 days a week to preserve muscle mass.",
    },
    {
        "title": "Break Up Sitting Time",
        "detail": "Stand up and stretch for 3–5 minutes every hour of desk study or computer work.",
    },
    {
        "title": "Sleep & Recovery",
        "detail": "Consistent 7–8 hours of sleep regulates hunger hormones and supports immune recovery.",
    },
]


MEAL_IMAGE_BY_CATEGORY = {
    "Breakfast": "images/meal-breakfast.png",
    "Lunch": "images/meal-lunch.png",
    "Evening Snacks": "images/meal-snack.png",
    "Dinner": "images/meal-dinner.png",
}

NUTRITION_IMAGE_BY_CATEGORY = {
    "Proteins": "images/nutrient-proteins.png",
    "Carbohydrates": "images/nutrient-carbs.png",
    "Vitamins": "images/nutrient-vitamins.png",
    "Minerals": "images/nutrient-minerals.png",
    "Healthy fats": "images/nutrient-fats.png",
    "Fruits and vegetables": "images/nutrient-produce.png",
    "Balanced diet information": "images/hero-balanced-diet.png",
}

NUTRITION_GUIDE_META = {
    "Proteins": {
        "short_label": "Proteins",
        "subtitle": "Muscle & repair",
        "icon": "bi-lightning-charge-fill",
        "daily_target": "0.8–1.2 g / kg body weight",
        "pro_tip": "Spread protein across all 3 meals + snacks for better muscle synthesis and steady satiety.",
    },
    "Carbohydrates": {
        "short_label": "Carbs & Fiber",
        "subtitle": "Steady energy",
        "icon": "bi-fire",
        "daily_target": "45–55% of daily calories",
        "pro_tip": "Swap refined white flour for millets, oats, brown rice, and whole-wheat roti to avoid sugar crashes.",
    },
    "Vitamins": {
        "short_label": "Vitamins",
        "subtitle": "Immunity & glow",
        "icon": "bi-brightness-high-fill",
        "daily_target": "5+ colorful servings / day",
        "pro_tip": "Pair fat-soluble Vitamins A, D, E, K with a teaspoon of olive oil, nuts, or seeds for absorption.",
    },
    "Minerals": {
        "short_label": "Minerals",
        "subtitle": "Bones & blood",
        "icon": "bi-gem",
        "daily_target": "1000 mg Ca • 14–18 mg Fe",
        "pro_tip": "Add lemon juice to spinach or dal—Vitamin C boosts plant-based iron absorption up to 3x.",
    },
    "Healthy fats": {
        "short_label": "Healthy Fats",
        "subtitle": "Brain & heart",
        "icon": "bi-droplet-half",
        "daily_target": "20–30% of daily calories",
        "pro_tip": "Favor walnuts, flaxseeds, chia, avocado, and cold-pressed oils while avoiding trans fats.",
    },
    "Fruits and vegetables": {
        "short_label": "Produce",
        "subtitle": "50% of your plate",
        "icon": "bi-flower1",
        "daily_target": "400 g+ (5 servings) / day",
        "pro_tip": "Aim for 3+ natural colors on your plate daily to cover diverse antioxidants and prebiotic fiber.",
    },
    "Balanced diet information": {
        "short_label": "Balanced Plate",
        "subtitle": "50 / 25 / 25 rule",
        "icon": "bi-pie-chart-fill",
        "daily_target": "50% produce • 25% grain • 25% protein",
        "pro_tip": "Use the 50/25/25 visual plate guide at lunch and dinner—no strict calorie counting required.",
    },
}

FOOD_IMAGE_PRESETS = [
    ("Balanced Diet Plate", "images/hero-balanced-diet.png"),
    ("Nutrient Assortment", "images/nutrition-banner.png"),
    ("Proteins & Lentils", "images/nutrient-proteins.png"),
    ("Whole-Grain Carbs", "images/nutrient-carbs.png"),
    ("Vitamin-Rich Foods", "images/nutrient-vitamins.png"),
    ("Mineral-Rich Foods", "images/nutrient-minerals.png"),
    ("Healthy Fats & Nuts", "images/nutrient-fats.png"),
    ("Fresh Fruits & Veggies", "images/nutrient-produce.png"),
    ("Oats & Berry Breakfast", "images/meal-breakfast.png"),
    ("Moong Dal Chilla", "images/recipe-moong-chilla.png"),
    ("Ragi Banana Pancakes", "images/recipe-ragi-pancakes.png"),
    ("Vegetable Poha & Sprouts", "images/recipe-veg-poha.png"),
    ("Roti & Palak Dal Thali", "images/meal-lunch.png"),
    ("Chickpea Buddha Bowl", "images/recipe-buddha-bowl.png"),
    ("Quinoa & Rajma Bowl", "images/recipe-quinoa-rajma.png"),
    ("Ragi Mudde & Sambar", "images/recipe-ragi-sambar.png"),
    ("Makhana Trail Mix", "images/meal-snack.png"),
    ("Sprout Veggie Chaat", "images/recipe-sprout-chaat.png"),
    ("Hummus & Rainbow Veggies", "images/recipe-hummus-veggies.png"),
    ("Sweet Potato & Avocado Chaat", "images/recipe-sweet-potato-chaat.png"),
    ("Millet Veggie Khichdi", "images/meal-dinner.png"),
    ("Grilled Paneer & Greens", "images/recipe-grilled-paneer.png"),
    ("Spinach & Lentil Soup", "images/recipe-lentil-soup.png"),
    ("Oats & Veg Uttapam", "images/recipe-oats-uttapam.png"),
    ("Avocado Spinach Toast", "images/recipe-avocado-toast.png"),
    ("Idli & Veg Sambar", "images/recipe-idli-sambar.png"),
    ("Mediterranean Falafel Bowl", "images/recipe-falafel-bowl.png"),
    ("Rajma Chawal & Raita", "images/recipe-rajma-chawal.png"),
    ("Baked Paneer Tikka", "images/recipe-paneer-tikka.png"),
]

MEAL_VIDEO_BY_CATEGORY = {
    "Breakfast": "videos/recipe-oats-berry-protein-bowl.mp4",
    "Lunch": "videos/recipe-roti-palak-dal-thali.mp4",
    "Evening Snacks": "videos/recipe-roasted-makhana-mix.mp4",
    "Dinner": "videos/recipe-millet-khichdi.mp4",
}

# Curated BMI-goal suitability tags & highlights per dish
BMI_RECIPE_PROFILES = {
    "Oats & Berry Protein Bowl": {"goals": ["underweight", "normal"], "kcal": "340 kcal", "tag": "Sustained Fiber & Protein"},
    "Savory Moong Dal Chilla (Lentil Crepes)": {"goals": ["normal", "overweight", "obese"], "kcal": "290 kcal", "tag": "High Protein • Low GI"},
    "Ragi Banana & Walnut Pancakes": {"goals": ["underweight", "normal"], "kcal": "320 kcal", "tag": "Healthy Fats & Calcium"},
    "Vegetable Poha with Peanuts & Sprouts": {"goals": ["normal", "overweight", "obese"], "kcal": "285 kcal", "tag": "Light & Sprout-Rich"},
    "Avocado & Spinach Whole-Grain Toast": {"goals": ["underweight", "normal"], "kcal": "355 kcal", "tag": "Calorie-Dense Omega-3"},
    "Idli & Vegetable Sambar with Mint-Coconut Chutney": {"goals": ["normal", "overweight", "obese"], "kcal": "310 kcal", "tag": "Steamed • Zero Frying"},
    "Whole-Wheat Roti, Palak Dal & Curd Thali": {"goals": ["underweight", "normal"], "kcal": "460 kcal", "tag": "Complete 50/25/25 Meal"},
    "Brown Rice Chickpea Buddha Bowl": {"goals": ["normal", "overweight"], "kcal": "430 kcal", "tag": "High-Fiber Plant Protein"},
    "Quinoa & Rajma Power Salad Bowl": {"goals": ["underweight", "normal", "overweight"], "kcal": "410 kcal", "tag": "Complete Amino Acids"},
    "Ragi Mudde, Sambar & Stir-Fried Beans Platter": {"goals": ["underweight", "normal"], "kcal": "440 kcal", "tag": "Complex Millet Energy"},
    "Mediterranean Falafel, Hummus & Tabouli Bowl": {"goals": ["underweight", "normal"], "kcal": "445 kcal", "tag": "Heart-Healthy Mediterranean"},
    "Rajma Chawal with Cucumber Raita & Beetroot Salad": {"goals": ["underweight", "normal"], "kcal": "470 kcal", "tag": "Wholesome Mass Builder"},
    "Roasted Makhana & Chickpea Trail Mix": {"goals": ["normal", "overweight", "obese"], "kcal": "210 kcal", "tag": "Crunchy • Oil-Free Snack"},
    "Sprouted Moong & Veggie Chaat": {"goals": ["overweight", "obese", "normal"], "kcal": "195 kcal", "tag": "Low-Calorie High Fiber"},
    "Hummus with Rainbow Veggie Sticks & Whole-Wheat Pita": {"goals": ["underweight", "normal", "overweight"], "kcal": "260 kcal", "tag": "Healthy Fats & Crunch"},
    "Baked Sweet Potato & Avocado Chaat": {"goals": ["underweight", "normal"], "kcal": "275 kcal", "tag": "Creamy Good Fats & Energy"},
    "Baked Paneer Tikka Skewers with Bell Peppers": {"goals": ["underweight", "normal", "overweight", "obese"], "kcal": "295 kcal", "tag": "High Protein • Baked"},
    "Millet Khichdi with Seasonal Vegetables": {"goals": ["normal", "overweight", "obese"], "kcal": "350 kcal", "tag": "Light & Gut-Friendly"},
    "Grilled Paneer/Tofu & Stir-Fried Greens": {"goals": ["overweight", "obese", "normal"], "kcal": "360 kcal", "tag": "High Protein • Low Carb"},
    "Spinach & Lentil Soup with Garlic Whole-Grain Toast": {"goals": ["overweight", "obese", "normal"], "kcal": "315 kcal", "tag": "Warm & Filling • Low Fat"},
    "Oats & Vegetable Uttapam with Coconut Chutney": {"goals": ["normal", "overweight", "obese"], "kcal": "330 kcal", "tag": "Veggie-Loaded & Filling"},
}


def _sanitize_csv_cell(value: str) -> str:
    """Prevent CSV formula injection when opening exported files in spreadsheet apps."""
    text = str(value or "")
    if text and text.lstrip()[0:1] in ("=", "+", "-", "@", "\t", "\r"):
        return "'" + text
    return text


def _is_safe_local_redirect(target: str | None) -> bool:
    """Allow only relative local redirect paths to prevent open redirects."""
    return bool(target and target.startswith("/") and not target.startswith("//"))


def create_app(test_config: dict | None = None) -> Flask:
    """Application factory creating and configuring the Flask app."""
    app = Flask(__name__)
    app.config.from_object(Config)
    if test_config:
        app.config.update(test_config)

    db.init_app(app)

    # ------------------------------------------------------------------
    # CSRF Protection Helpers
    # ------------------------------------------------------------------
    def get_csrf_token() -> str:
        token = session.get("_csrf_token")
        if not token:
            token = secrets.token_urlsafe(32)
            session["_csrf_token"] = token
        return token

    app.jinja_env.globals["csrf_token"] = get_csrf_token

    @app.before_request
    def verify_csrf():
        if app.config.get("WTF_CSRF_ENABLED", True) and request.method == "POST":
            session_token = session.get("_csrf_token")
            submitted_token = request.form.get("csrf_token")
            if not session_token or not submitted_token or not secrets.compare_digest(session_token, submitted_token):
                abort(400, description="Invalid or missing CSRF token. Please refresh the page and try again.")

    # ------------------------------------------------------------------
    # Auth Decorators & Context Helpers
    # ------------------------------------------------------------------
    def login_required(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("user_id"):
                flash("Please sign in to access this page.", "warning")
                return redirect(url_for("login", next=request.path))
            return view(*args, **kwargs)

        return wrapped

    def admin_required(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("user_id"):
                flash("Administrator login required.", "warning")
                return redirect(url_for("admin_login"))
            if session.get("user_role") != "admin":
                flash("Access denied: Administrator privileges required.", "danger")
                return redirect(url_for("dashboard"))
            return view(*args, **kwargs)

        return wrapped

    @app.context_processor
    def inject_current_user():
        return {
            "current_user_id": session.get("user_id"),
            "current_user_name": session.get("user_name"),
            "current_user_role": session.get("user_role"),
        }

    # ------------------------------------------------------------------
    # Public Pages
    # ------------------------------------------------------------------
    @app.route("/")
    def index():
        nutrition_items = Nutrition.query.order_by(Nutrition.id.asc()).limit(6).all()
        all_recipes = Recipe.query.order_by(Recipe.id.asc()).all()
        featured_recipes = all_recipes[:8]
        hero_recipe = next(
            (r for r in all_recipes if "Avocado & Spinach" in r.recipe_name),
            all_recipes[0] if all_recipes else None,
        )
        recipes_by_category = {
            cat: [r for r in all_recipes if r.category == cat][:4]
            for cat in ["Breakfast", "Lunch", "Evening Snacks", "Dinner"]
        }
        return render_template(
            "index.html",
            nutrition_items=nutrition_items,
            featured_recipes=featured_recipes,
            all_recipes=all_recipes,
            recipes_by_category=recipes_by_category,
            hero_recipe=hero_recipe,
            total_recipes=len(all_recipes),
            total_nutrition=Nutrition.query.count(),
            health_tips=HEALTH_TIPS[:4],
        )

    @app.route("/nutrition")
    def nutrition():
        selected_category = request.args.get("category", "all").strip()
        all_items = Nutrition.query.order_by(Nutrition.id.asc()).all()
        counts = Counter(item.category for item in all_items)
        categories = list(dict.fromkeys(item.category for item in all_items))

        if not selected_category or selected_category.lower() == "all" or selected_category not in categories:
            selected_category = "all"

        if selected_category == "all":
            items = all_items
        else:
            items = [item for item in all_items if item.category == selected_category]

        category_cards = [
            {
                "key": "all",
                "label": "All Nutrients",
                "subtitle": "Complete guide",
                "icon": "bi-grid-fill",
                "image": "images/nutrition-banner.png",
                "count": len(all_items),
            }
        ]
        for cat in categories:
            meta = NUTRITION_GUIDE_META.get(cat, {})
            category_cards.append(
                {
                    "key": cat,
                    "label": meta.get("short_label", cat),
                    "subtitle": meta.get("subtitle", "Essential guide"),
                    "icon": meta.get("icon", "bi-leaf"),
                    "image": NUTRITION_IMAGE_BY_CATEGORY.get(cat, "images/nutrition-banner.png"),
                    "count": counts.get(cat, 0),
                }
            )

        return render_template(
            "nutrition.html",
            items=items,
            categories=categories,
            category_cards=category_cards,
            nutrition_meta=NUTRITION_GUIDE_META,
            nutrition_recipes=_get_bmi_recipes(),
            selected_category=selected_category,
        )

    @app.route("/meals")
    def meals():
        meal_categories = ["Breakfast", "Lunch", "Evening Snacks", "Dinner"]
        grouped_meals = {
            cat: Recipe.query.filter_by(category=cat).order_by(Recipe.id.asc()).all()
            for cat in meal_categories
        }
        return render_template("meals.html", grouped_meals=grouped_meals, meal_categories=meal_categories)

    @app.route("/recipes")
    def recipes():
        selected_category = request.args.get("category", "all").strip()
        meal_type_defs = [
            {
                "key": "all",
                "label": "All Meals",
                "subtitle": "Full menu",
                "icon": "bi-grid-fill",
                "image": "images/hero-balanced-diet.png",
            },
            {
                "key": "Breakfast",
                "label": "Breakfast",
                "subtitle": "Morning fuel",
                "icon": "bi-sunrise-fill",
                "image": MEAL_IMAGE_BY_CATEGORY["Breakfast"],
            },
            {
                "key": "Lunch",
                "label": "Lunch",
                "subtitle": "Midday balance",
                "icon": "bi-sun-fill",
                "image": MEAL_IMAGE_BY_CATEGORY["Lunch"],
            },
            {
                "key": "Evening Snacks",
                "label": "Evening Snacks",
                "subtitle": "Smart bites",
                "icon": "bi-cup-hot-fill",
                "image": MEAL_IMAGE_BY_CATEGORY["Evening Snacks"],
            },
            {
                "key": "Dinner",
                "label": "Dinner",
                "subtitle": "Light & calm",
                "icon": "bi-moon-stars-fill",
                "image": MEAL_IMAGE_BY_CATEGORY["Dinner"],
            },
        ]
        categories = ["Breakfast", "Lunch", "Evening Snacks", "Dinner"]
        if not selected_category or selected_category.lower() == "all" or selected_category not in categories:
            selected_category = "all"

        all_recipes = Recipe.query.order_by(Recipe.id.asc()).all()
        counts = Counter(r.category for r in all_recipes)
        meal_types = []
        for item in meal_type_defs:
            count = len(all_recipes) if item["key"] == "all" else counts.get(item["key"], 0)
            meal_types.append({**item, "count": count})

        if selected_category == "all":
            recipe_list = all_recipes
        else:
            recipe_list = [r for r in all_recipes if r.category == selected_category]

        return render_template(
            "recipes.html",
            recipes=recipe_list,
            categories=categories,
            meal_types=meal_types,
            selected_category=selected_category,
        )

    def _get_bmi_recipes() -> list[dict]:
        """Serialize recipes with BMI suitability tags and static URLs for live recommendations."""
        rows = Recipe.query.order_by(Recipe.id.asc()).all()
        result = []
        for r in rows:
            prof = BMI_RECIPE_PROFILES.get(
                r.recipe_name,
                {"goals": ["underweight", "normal", "overweight", "obese"], "kcal": "Balanced", "tag": "Wholesome Choice"},
            )
            result.append(
                {
                    "name": r.recipe_name,
                    "category": r.category,
                    "ingredients": r.ingredients,
                    "steps": r.preparation_steps,
                    "image": url_for("static", filename=r.image),
                    "video": url_for("static", filename=r.video) if r.video else "",
                    "goals": prof["goals"],
                    "kcal": prof["kcal"],
                    "tag": prof["tag"],
                }
            )
        return result

    @app.route("/bmi")
    def bmi():
        user = db.session.get(User, session["user_id"]) if session.get("user_id") else None
        return render_template("bmi.html", user=user, bmi_recipes=_get_bmi_recipes())

    # ------------------------------------------------------------------
    # Authentication Routes
    # ------------------------------------------------------------------
    @app.route("/register", methods=["GET", "POST"])
    def register():
        if session.get("user_id"):
            return redirect(url_for("dashboard"))

        if request.method == "POST":
            full_name = request.form.get("full_name", "").strip()
            email = request.form.get("email", "").strip().lower()
            password = request.form.get("password", "")
            confirm_password = request.form.get("confirm_password", "")

            if len(full_name) < 2:
                flash("Please enter your full name (at least 2 characters).", "danger")
                return render_template("register.html")

            if not EMAIL_REGEX.match(email):
                flash("Please enter a valid email address.", "danger")
                return render_template("register.html")

            if len(password) < 8:
                flash("Password must be at least 8 characters long.", "danger")
                return render_template("register.html")

            if password != confirm_password:
                flash("Passwords do not match.", "danger")
                return render_template("register.html")

            if User.query.filter_by(email=email).first():
                flash("An account with this email already exists. Please log in instead.", "warning")
                return render_template("register.html")

            new_user = User(
                full_name=full_name,
                email=email,
                password_hash=generate_password_hash(password),
                role="user",
            )
            db.session.add(new_user)
            db.session.commit()

            flash("Registration successful! You can now log in to your account.", "success")
            return redirect(url_for("login"))

        return render_template("register.html")

    @app.route("/login", methods=["GET", "POST"])
    def login():
        if session.get("user_id"):
            if session.get("user_role") == "admin":
                return redirect(url_for("admin_dashboard"))
            return redirect(url_for("dashboard"))

        if request.method == "POST":
            email = request.form.get("email", "").strip().lower()
            password = request.form.get("password", "")

            user = User.query.filter_by(email=email).first()
            if not user or not check_password_hash(user.password_hash, password):
                flash("Invalid email or password.", "danger")
                return render_template("login.html")

            session.clear()
            session["user_id"] = user.id
            session["user_name"] = user.full_name
            session["user_email"] = user.email
            session["user_role"] = user.role
            session.permanent = True

            flash(f"Welcome back, {user.full_name}!", "success")
            next_url = request.args.get("next") or request.form.get("next")
            if _is_safe_local_redirect(next_url):
                return redirect(next_url)
            if user.role == "admin":
                return redirect(url_for("admin_dashboard"))
            return redirect(url_for("dashboard"))

        return render_template("login.html")

    @app.route("/admin/login", methods=["GET", "POST"])
    def admin_login():
        if session.get("user_id") and session.get("user_role") == "admin":
            return redirect(url_for("admin_dashboard"))

        if request.method == "POST":
            email = request.form.get("email", "").strip().lower()
            password = request.form.get("password", "")

            user = User.query.filter_by(email=email, role="admin").first()
            if not user or not check_password_hash(user.password_hash, password):
                flash("Invalid administrator credentials.", "danger")
                return render_template("admin_login.html")

            session.clear()
            session["user_id"] = user.id
            session["user_name"] = user.full_name
            session["user_email"] = user.email
            session["user_role"] = user.role
            session.permanent = True

            flash("Administrator session started.", "success")
            return redirect(url_for("admin_dashboard"))

        return render_template("admin_login.html")

    @app.route("/forgot-password", methods=["GET", "POST"])
    def forgot_password():
        if request.method == "POST":
            email = request.form.get("email", "").strip().lower()
            full_name = request.form.get("full_name", "").strip()
            new_password = request.form.get("new_password", "")
            confirm_password = request.form.get("confirm_password", "")

            user = User.query.filter_by(email=email).first()
            if not user or user.full_name.strip().lower() != full_name.lower():
                flash("We could not verify an account matching that email and full name.", "danger")
                return render_template("forgot_password.html")

            if len(new_password) < 8:
                flash("New password must be at least 8 characters long.", "danger")
                return render_template("forgot_password.html")

            if new_password != confirm_password:
                flash("Passwords do not match.", "danger")
                return render_template("forgot_password.html")

            user.password_hash = generate_password_hash(new_password)
            db.session.commit()
            flash("Your password has been updated. Please sign in with your new password.", "success")
            return redirect(url_for("login"))

        return render_template("forgot_password.html")

    @app.route("/logout")
    def logout():
        session.clear()
        flash("You have been logged out securely.", "info")
        return redirect(url_for("index"))

    # ------------------------------------------------------------------
    # Authenticated User Dashboard & Profile
    # ------------------------------------------------------------------
    @app.route("/dashboard")
    @login_required
    def dashboard():
        user = db.session.get(User, session["user_id"])
        if not user:
            session.clear()
            return redirect(url_for("login"))

        nutrition_guides = Nutrition.query.order_by(Nutrition.id.asc()).limit(4).all()
        daily_meals = {
            cat: Recipe.query.filter_by(category=cat).first()
            for cat in ["Breakfast", "Lunch", "Evening Snacks", "Dinner"]
        }
        featured_recipes = Recipe.query.order_by(Recipe.id.asc()).limit(4).all()

        return render_template(
            "dashboard.html",
            user=user,
            nutrition_guides=nutrition_guides,
            daily_meals=daily_meals,
            featured_recipes=featured_recipes,
            bmi_recipes=_get_bmi_recipes(),
            health_tips=HEALTH_TIPS,
            fitness_tips=FITNESS_TIPS,
        )

    @app.route("/profile", methods=["GET", "POST"])
    @login_required
    def profile():
        user = db.session.get(User, session["user_id"])
        if not user:
            session.clear()
            return redirect(url_for("login"))

        if request.method == "POST":
            action = request.form.get("action", "update_profile")

            if action == "update_profile":
                new_name = request.form.get("full_name", "").strip()
                if len(new_name) < 2:
                    flash("Full name must be at least 2 characters.", "danger")
                else:
                    user.full_name = new_name
                    session["user_name"] = new_name

                    # Optional health profile fields (preserve existing if omitted from simple forms)
                    if "age" in request.form:
                        raw_age = request.form.get("age", "").strip()
                        if not raw_age:
                            user.age = None
                        else:
                            try:
                                parsed_age = int(raw_age)
                                if 10 <= parsed_age <= 110:
                                    user.age = parsed_age
                            except ValueError:
                                pass

                    if "gender" in request.form:
                        user.gender = request.form.get("gender", "").strip()[:20] or None

                    if "height_cm" in request.form:
                        raw_h = request.form.get("height_cm", "").strip()
                        if not raw_h:
                            user.height_cm = None
                        else:
                            try:
                                parsed_h = float(raw_h)
                                if 80 <= parsed_h <= 250:
                                    user.height_cm = round(parsed_h, 1)
                            except ValueError:
                                pass

                    if "weight_kg" in request.form:
                        raw_w = request.form.get("weight_kg", "").strip()
                        if not raw_w:
                            user.weight_kg = None
                        else:
                            try:
                                parsed_w = float(raw_w)
                                if 20 <= parsed_w <= 300:
                                    user.weight_kg = round(parsed_w, 1)
                            except ValueError:
                                pass

                    if "dietary_preference" in request.form:
                        user.dietary_preference = request.form.get("dietary_preference", "").strip()[:60] or None
                    if "health_goal" in request.form:
                        user.health_goal = request.form.get("health_goal", "").strip()[:80] or None
                    if "activity_level" in request.form:
                        user.activity_level = request.form.get("activity_level", "").strip()[:40] or None
                    if "bio" in request.form:
                        user.bio = request.form.get("bio", "").strip()[:300] or None

                    db.session.commit()
                    flash("Profile updated successfully.", "success")

            elif action == "change_password":
                current_pw = request.form.get("current_password", "")
                new_pw = request.form.get("new_password", "")
                confirm_pw = request.form.get("confirm_password", "")

                if not check_password_hash(user.password_hash, current_pw):
                    flash("Current password is incorrect.", "danger")
                elif len(new_pw) < 8:
                    flash("New password must be at least 8 characters long.", "danger")
                elif new_pw != confirm_pw:
                    flash("New passwords do not match.", "danger")
                else:
                    user.password_hash = generate_password_hash(new_pw)
                    db.session.commit()
                    flash("Password changed successfully.", "success")

            return redirect(url_for("profile"))

        # Compute live personal health snapshot metrics
        name_parts = [p for p in (user.full_name or "U").split() if p]
        initials = (name_parts[0][0] + (name_parts[-1][0] if len(name_parts) > 1 else "")).upper()

        profile_fields = [
            user.full_name,
            user.age,
            user.gender,
            user.height_cm,
            user.weight_kg,
            user.dietary_preference,
            user.health_goal,
            user.activity_level,
        ]
        completeness_pct = round((sum(1 for f in profile_fields if f) / len(profile_fields)) * 100)

        bmi_val = None
        bmi_label = "Not Set"
        bmi_badge = "bg-secondary"
        daily_calories = None
        water_liters = None

        if user.height_cm and user.weight_kg and user.height_cm > 0 and user.weight_kg > 0:
            h_m = user.height_cm / 100.0
            bmi_val = round(user.weight_kg / (h_m * h_m), 1)
            if bmi_val < 18.5:
                bmi_label, bmi_badge = "Underweight", "bg-info text-dark"
            elif bmi_val < 25:
                bmi_label, bmi_badge = "Normal Weight", "bg-success"
            elif bmi_val < 30:
                bmi_label, bmi_badge = "Overweight", "bg-warning text-dark"
            else:
                bmi_label, bmi_badge = "Obese", "bg-danger"

            water_liters = round(max(1.5, min(4.5, user.weight_kg * 0.033)), 1)
            age_v = user.age or 24
            sex_offset = 5 if (user.gender or "").lower() == "male" else -161
            act_map = {"Sedentary": 1.2, "Light": 1.375, "Moderate": 1.55, "Active": 1.725}
            act_mult = act_map.get(user.activity_level or "Light", 1.375)
            bmr = 10 * user.weight_kg + 6.25 * user.height_cm - 5 * age_v + sex_offset
            daily_calories = max(1200, int(round(bmr * act_mult)))

        return render_template(
            "profile.html",
            user=user,
            initials=initials,
            completeness_pct=completeness_pct,
            bmi_val=bmi_val,
            bmi_label=bmi_label,
            bmi_badge=bmi_badge,
            daily_calories=daily_calories,
            water_liters=water_liters,
        )

    # ------------------------------------------------------------------
    # Administrator Dashboard & CRUD
    # ------------------------------------------------------------------
    @app.route("/admin/dashboard")
    @admin_required
    def admin_dashboard():
        users = User.query.order_by(User.created_at.desc()).all()
        nutrition_list = Nutrition.query.order_by(Nutrition.id.asc()).all()
        recipes_list = Recipe.query.order_by(Recipe.id.asc()).all()

        return render_template(
            "admin_dashboard.html",
            total_users=len(users),
            total_recipes=len(recipes_list),
            users=users,
            nutrition_list=nutrition_list,
            recipes_list=recipes_list,
            food_image_presets=FOOD_IMAGE_PRESETS,
        )

    @app.route("/admin/users/<int:user_id>/toggle-role", methods=["POST"])
    @admin_required
    def toggle_user_role(user_id: int):
        if user_id == session.get("user_id"):
            flash("You cannot change your own administrator role while logged in.", "warning")
            return redirect(url_for("admin_dashboard"))
        target = db.session.get(User, user_id)
        if not target:
            flash("User not found.", "warning")
            return redirect(url_for("admin_dashboard"))

        target.role = "admin" if target.role == "user" else "user"
        db.session.commit()
        flash(f"Updated {target.full_name}'s role to {target.role}.", "success")
        return redirect(url_for("admin_dashboard"))

    @app.route("/admin/users/<int:user_id>/delete", methods=["POST"])
    @admin_required
    def delete_user(user_id: int):
        if user_id == session.get("user_id"):
            flash("You cannot delete your own active administrator account.", "warning")
            return redirect(url_for("admin_dashboard"))
        target = db.session.get(User, user_id)
        if not target:
            flash("User not found.", "warning")
            return redirect(url_for("admin_dashboard"))
        db.session.delete(target)
        db.session.commit()
        flash(f"User {target.email} deleted.", "info")
        return redirect(url_for("admin_dashboard"))

    @app.route("/admin/nutrition/add", methods=["POST"])
    @admin_required
    def add_nutrition():
        title = request.form.get("title", "").strip()
        category = request.form.get("category", "").strip()
        description = request.form.get("description", "").strip()
        food_sources = request.form.get("food_sources", "").strip()
        default_img = NUTRITION_IMAGE_BY_CATEGORY.get(category, "images/nutrition-banner.png")
        raw_image = request.form.get("image", "").strip()
        image = raw_image if raw_image and ".." not in raw_image else default_img

        if not title or not category or not description or not food_sources:
            flash("All nutrition guide fields are required.", "danger")
            return redirect(url_for("admin_dashboard"))

        db.session.add(
            Nutrition(
                title=title,
                category=category,
                description=description,
                food_sources=food_sources,
                image=image,
            )
        )
        db.session.commit()
        flash("Nutrition guide added successfully.", "success")
        return redirect(url_for("admin_dashboard"))

    @app.route("/admin/nutrition/<int:item_id>/delete", methods=["POST"])
    @admin_required
    def delete_nutrition(item_id: int):
        item = db.session.get(Nutrition, item_id)
        if item:
            db.session.delete(item)
            db.session.commit()
            flash("Nutrition guide removed.", "info")
        return redirect(url_for("admin_dashboard"))

    @app.route("/admin/recipes/add", methods=["POST"])
    @admin_required
    def add_recipe():
        recipe_name = request.form.get("recipe_name", "").strip()
        category = request.form.get("category", "").strip()
        ingredients = request.form.get("ingredients", "").strip()
        preparation_steps = request.form.get("preparation_steps", "").strip()
        default_img = MEAL_IMAGE_BY_CATEGORY.get(category, "images/meal-lunch.png")
        raw_image = request.form.get("image", "").strip()
        image = raw_image if raw_image and ".." not in raw_image else default_img
        default_vid = MEAL_VIDEO_BY_CATEGORY.get(category, "videos/recipe-roti-palak-dal-thali.mp4")
        raw_video = request.form.get("video", "").strip()
        video = raw_video if raw_video and ".." not in raw_video else default_vid

        if not recipe_name or not category or not ingredients or not preparation_steps:
            flash("All recipe fields are required.", "danger")
            return redirect(url_for("admin_dashboard"))

        db.session.add(
            Recipe(
                recipe_name=recipe_name,
                category=category,
                ingredients=ingredients,
                preparation_steps=preparation_steps,
                image=image,
                video=video,
            )
        )
        db.session.commit()
        flash("Healthy recipe added successfully.", "success")
        return redirect(url_for("admin_dashboard"))

    @app.route("/admin/recipes/<int:recipe_id>/delete", methods=["POST"])
    @admin_required
    def delete_recipe(recipe_id: int):
        recipe = db.session.get(Recipe, recipe_id)
        if recipe:
            db.session.delete(recipe)
            db.session.commit()
            flash("Recipe removed.", "info")
        return redirect(url_for("admin_dashboard"))

    # ------------------------------------------------------------------
    # Error Handlers
    # ------------------------------------------------------------------
    @app.errorhandler(400)
    def bad_request(err):
        flash(getattr(err, "description", "Bad request."), "danger")
        return redirect(request.referrer or url_for("index"))

    @app.errorhandler(404)
    def not_found(err):
        return render_template("error.html", code=404, title="Page Not Found", message="The requested page could not be found."), 404

    @app.errorhandler(500)
    def server_error(err):
        return render_template("error.html", code=500, title="Server Error", message="An unexpected error occurred. Please check database connectivity."), 500

    # Initialize database tables and seed data when requested
    if app.config.get("AUTO_INIT_DB", True):
        with app.app_context():
            try:
                db.create_all()
                inspector = inspect(db.engine)
                if "recipes" in inspector.get_table_names():
                    existing_cols = {c["name"] for c in inspector.get_columns("recipes")}
                    if "video" not in existing_cols:
                        db.session.execute(text("ALTER TABLE recipes ADD COLUMN video VARCHAR(255)"))
                        db.session.commit()
                if "users" in inspector.get_table_names():
                    user_cols = {c["name"] for c in inspector.get_columns("users")}
                    migrations = [
                        ("age", "INTEGER"),
                        ("gender", "VARCHAR(20)"),
                        ("height_cm", "FLOAT"),
                        ("weight_kg", "FLOAT"),
                        ("dietary_preference", "VARCHAR(60)"),
                        ("health_goal", "VARCHAR(80)"),
                        ("activity_level", "VARCHAR(40)"),
                        ("bio", "TEXT"),
                    ]
                    altered = False
                    for col_name, col_type in migrations:
                        if col_name not in user_cols:
                            db.session.execute(text(f"ALTER TABLE users ADD COLUMN {col_name} {col_type}"))
                            altered = True
                    if altered:
                        db.session.commit()
                seed_initial_data()
            except Exception as exc:  # pragma: no cover - surfaced clearly for p
                app.logger.warning("Database auto-initialization skipped/failed: %s", exc)

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
