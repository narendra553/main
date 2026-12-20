"""Automated test suite for the Community Health & Balanced Diet Awareness Portal."""

import os
import tempfile
import unittest

from app import _is_safe_local_redirect, _sanitize_csv_cell, create_app
from models import Nutrition, Recipe, User, db


class CommunityHealthPortalTests(unittest.TestCase):
    """End-to-end tests using an isolated temporary SQLite database."""

    def setUp(self):
        self.db_fd, self.db_path = tempfile.mkstemp(suffix=".db")
        self.app = create_app(
            {
                "TESTING": True,
                "WTF_CSRF_ENABLED": False,
                "SQLALCHEMY_DATABASE_URI": f"sqlite:///{self.db_path}",
                "AUTO_INIT_DB": True,
                "SECRET_KEY": "test-secret-key",
            }
        )
        self.client = self.app.test_client()

    def tearDown(self):
        with self.app.app_context():
            db.session.remove()
            db.engine.dispose()
        os.close(self.db_fd)
        if os.path.exists(self.db_path):
            os.remove(self.db_path)

    def _login(self, email: str, password: str, admin: bool = False):
        endpoint = "/admin/login" if admin else "/login"
        return self.client.post(
            endpoint,
            data={"email": email, "password": password},
            follow_redirects=True,
        )

    def test_public_pages_render(self):
        for path in ["/", "/nutrition", "/nutrition?category=Proteins", "/meals", "/recipes", "/recipes?q=Oats", "/bmi"]:
            resp = self.client.get(path)
            self.assertEqual(resp.status_code, 200, f"Expected 200 for {path}")

    def test_404_error_page(self):
        resp = self.client.get("/nonexistent-page-xyz")
        self.assertEqual(resp.status_code, 404)
        self.assertIn(b"Page Not Found", resp.data)

    def test_register_login_profile_and_password_reset(self):
        reg = self.client.post(
            "/register",
            data={
                "full_name": "Priya Nair",
                "email": "priya@example.com",
                "password": "Password@123",
                "confirm_password": "Password@123",
            },
            follow_redirects=True,
        )
        self.assertEqual(reg.status_code, 200)
        self.assertIn(b"Registration successful", reg.data)

        login_resp = self._login("priya@example.com", "Password@123")
        self.assertEqual(login_resp.status_code, 200)
        self.assertIn(b"Priya Nair", login_resp.data)

        # Update full health profile
        prof = self.client.post(
            "/profile",
            data={
                "action": "update_profile",
                "full_name": "Priya K Nair",
                "age": "26",
                "gender": "Female",
                "height_cm": "165",
                "weight_kg": "58",
                "activity_level": "Moderate",
                "dietary_preference": "Vegetarian",
                "health_goal": "Maintain Balanced Diet",
                "bio": "Whole foods and morning yoga.",
            },
            follow_redirects=True,
        )
        self.assertEqual(prof.status_code, 200)
        self.assertIn(b"Priya K Nair", prof.data)
        self.assertIn(b"21.3", prof.data)
        self.assertIn(b"Normal Weight", prof.data)
        self.assertIn(b"100%", prof.data)
        self.assertIn(b"Vegetarian", prof.data)

        self.client.get("/logout", follow_redirects=True)

        # Forgot password flow
        reset = self.client.post(
            "/forgot-password",
            data={
                "email": "priya@example.com",
                "full_name": "Priya K Nair",
                "new_password": "NewPassword@123",
                "confirm_password": "NewPassword@123",
            },
            follow_redirects=True,
        )
        self.assertEqual(reset.status_code, 200)
        self.assertIn(b"password has been updated", reset.data)

        relogin = self._login("priya@example.com", "NewPassword@123")
        self.assertIn(b"Welcome back", relogin.data)

    def test_admin_access_crud_and_csv_export(self):
        # Regular user cannot access admin dashboard
        self._login("student@nutriportal.local", "User@1234")
        denied = self.client.get("/admin/dashboard", follow_redirects=True)
        self.assertIn(b"Administrator privileges required", denied.data)
        self.client.get("/logout")

        # Admin login
        admin_resp = self._login("admin@nutriportal.local", "Admin@1234", admin=True)
        self.assertEqual(admin_resp.status_code, 200)
        self.assertIn(b"Administrator Control Dashboard", admin_resp.data)

        # Add & delete nutrition guide
        self.client.post(
            "/admin/nutrition/add",
            data={
                "title": "Water & Hydration",
                "category": "Minerals",
                "description": "Essential for circulation and temperature regulation.",
                "food_sources": "Plain water, buttermilk, coconut water.",
            },
            follow_redirects=True,
        )
        with self.app.app_context():
            nut = Nutrition.query.filter_by(title="Water & Hydration").first()
            self.assertIsNotNone(nut)
            nut_id = nut.id

        self.client.post(f"/admin/nutrition/{nut_id}/delete", follow_redirects=True)
        with self.app.app_context():
            self.assertIsNone(db.session.get(Nutrition, nut_id))

        # Add & delete recipe
        self.client.post(
            "/admin/recipes/add",
            data={
                "recipe_name": "Ragi Porridge",
                "category": "Breakfast",
                "ingredients": "Ragi flour, water, buttermilk",
                "preparation_steps": "Simmer and serve warm.",
            },
            follow_redirects=True,
        )
        with self.app.app_context():
            rec = Recipe.query.filter_by(recipe_name="Ragi Porridge").first()
            self.assertIsNotNone(rec)
            rec_id = rec.id

        self.client.post(f"/admin/recipes/{rec_id}/delete", follow_redirects=True)
        with self.app.app_context():
            self.assertIsNone(db.session.get(Recipe, rec_id))

    def test_security_helpers_and_csrf(self):
        self.assertEqual(_sanitize_csv_cell("=CMD()"), "'=CMD()")
        self.assertEqual(_sanitize_csv_cell("\t+1"), "'\t+1")
        self.assertEqual(_sanitize_csv_cell("Normal"), "Normal")
        self.assertTrue(_is_safe_local_redirect("/dashboard"))
        self.assertFalse(_is_safe_local_redirect("//evil.com"))
        self.assertFalse(_is_safe_local_redirect("https://evil.com"))

        csrf_app = create_app(
            {
                "TESTING": True,
                "WTF_CSRF_ENABLED": True,
                "SQLALCHEMY_DATABASE_URI": f"sqlite:///{self.db_path}",
                "AUTO_INIT_DB": False,
                "SECRET_KEY": "test-secret-key",
            }
        )
        csrf_client = csrf_app.test_client()
        resp = csrf_client.post("/login", data={"email": "a@b.com", "password": "x"})
        self.assertEqual(resp.status_code, 302)

    def test_all_recipes_have_images_and_ai_videos(self):
        static_root = os.path.join(os.path.dirname(os.path.dirname(__file__)), "static")
        with self.app.app_context():
            all_recipes = Recipe.query.all()
            self.assertGreaterEqual(len(all_recipes), 21)
            categories = {r.category for r in all_recipes}
            self.assertEqual(categories, {"Breakfast", "Lunch", "Evening Snacks", "Dinner"})
            for r in all_recipes:
                self.assertTrue(r.image, f"Missing image for {r.recipe_name}")
                self.assertTrue(r.video, f"Missing video for {r.recipe_name}")
                img_path = os.path.join(static_root, r.image)
                vid_path = os.path.join(static_root, r.video)
                self.assertTrue(os.path.isfile(img_path), f"Image missing on disk: {img_path}")
                self.assertTrue(os.path.isfile(vid_path), f"Video missing on disk: {vid_path}")
                self.assertGreater(os.path.getsize(vid_path), 500_000, f"Video too small: {vid_path}")

        resp = self.client.get("/recipes")
        self.assertEqual(resp.status_code, 200)
        self.assertNotIn(b'name="q"', resp.data)
        for meal_label in [b"All Meals", b"Breakfast", b"Lunch", b"Evening Snacks", b"Dinner"]:
            self.assertIn(meal_label, resp.data)
        self.assertIn(b"Watch AI Video", resp.data)
        self.assertIn(b"data-recipe-video=", resp.data)
        self.assertIn(b"Ragi Banana", resp.data)
        self.assertIn(b"Quinoa &amp; Rajma", resp.data)

        # Clicking a specific meal type lists only that meal type's recipes
        breakfast_resp = self.client.get("/recipes?category=Breakfast")
        self.assertEqual(breakfast_resp.status_code, 200)
        self.assertIn(b"Breakfast List", breakfast_resp.data)
        self.assertIn(b"Oats &amp; Berry Protein Bowl", breakfast_resp.data)
        self.assertNotIn(b"Millet Khichdi with Seasonal Vegetables", breakfast_resp.data)

        dinner_resp = self.client.get("/recipes?category=Dinner")
        self.assertEqual(dinner_resp.status_code, 200)
        self.assertIn(b"Dinner List", dinner_resp.data)
        self.assertIn(b"Millet Khichdi with Seasonal Vegetables", dinner_resp.data)
        self.assertNotIn(b"Oats &amp; Berry Protein Bowl", dinner_resp.data)

    def test_nutrition_studio_and_category_filtering(self):
        resp = self.client.get("/nutrition")
        self.assertEqual(resp.status_code, 200)
        self.assertIn(b"Create Your Daily Nutrition Blueprint", resp.data)
        self.assertIn(b"Nutrition For Every Need", resp.data)
        self.assertIn(b"nutFoodSwapsGrid", resp.data)
        self.assertIn(b"nutritionRecipesJson", resp.data)
        self.assertIn(b"All Nutrients", resp.data)
        self.assertIn(b"Daily Target:", resp.data)

        filtered = self.client.get("/nutrition?category=Proteins")
        self.assertEqual(filtered.status_code, 200)
        self.assertIn(b"Proteins", filtered.data)
        self.assertIn(b"Body Building &amp; Repair", filtered.data)
        self.assertNotIn(b"Primary Daily Energy", filtered.data)


if __name__ == "__main__":
    unittest.main()
