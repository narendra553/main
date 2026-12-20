# Web-Based Community Health and Balanced Diet Awareness Portal

A full-stack engineering mini project built with **Python Flask**, **Flask-SQLAlchemy**, **MySQL**, **Bootstrap 5**, and **Chart.js**.

## Key Features
- **Authentication & Role-Based Access**: User registration, user login, dedicated administrator login, forgot-password reset, secure `Werkzeug` password hashing, Flask session management, and CSRF protection.
- **Public Awareness Portal**: Home page, 7 nutrition categories (`Proteins`, `Carbohydrates`, `Vitamins`, `Minerals`, `Healthy fats`, `Fruits and vegetables`, `Balanced diet information`), Healthy Meal Suggestions (`Breakfast`, `Lunch`, `Evening Snacks`, `Dinner`), and searchable Healthy Recipes.
- **User Dashboard & Profile**: Personal wellness dashboard with daily meal suggestions, quick BMI calculator, diet & exercise tips, profile update, and password change.
- **13-Question Community Survey**: Stores anonymous or authenticated responses in MySQL (`survey_responses`) without collecting sensitive clinical data.
- **Admin Control Dashboard**: KPI cards, 4 interactive Chart.js analytics graphs, search/filterable survey responses, record deletion with confirmation, user role management, Nutrition/Recipe CRUD, and CSV export.

## Folder Structure
```text
community_health_portal/
├── app.py
├── config.py
├── models.py
├── seed.py
├── requirements.txt
├── database.sql
├── .env.example
├── README.md
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── forgot_password.html
│   ├── admin_login.html
│   ├── dashboard.html
│   ├── nutrition.html
│   ├── meals.html
│   ├── recipes.html
│   ├── survey.html
│   ├── admin_dashboard.html
│   ├── profile.html
│   └── error.html
├── static/
│   ├── css/style.css
│   ├── js/script.js
│   └── images/*.png
└── tests/
    └── test_app.py
```

## Setup & Installation

### 1. Create Virtual Environment & Install Dependencies
```bash
cd community_health_portal
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

### 2. Configure MySQL Database
1. Start your MySQL server (e.g., MySQL Workbench, XAMPP, or local `mysqld`).
2. Run `database.sql` to create the database and sample nutrition/recipe/survey rows:
   ```bash
   mysql -u root -p < database.sql
   ```
3. Copy `.env.example` to `.env` and update your local credentials (never commit `.env`):
   ```bash
   copy .env.example .env
   ```
   Set `SECRET_KEY`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, and `DB_NAME=community_health_portal`.

   > **Quick Local Preview Without MySQL:** If you want to test immediately before installing MySQL, set `DATABASE_URL=sqlite:///community_health_portal.db` in `.env`.

### 3. Run the Application
```bash
python app.py
```
Open `http://127.0.0.1:5000` in your browser.

On first startup, `seed.py` creates any missing tables and seeds demonstration accounts (configurable via `.env`):
- **Demo Admin**: `admin@nutriportal.local` / `Admin@1234` (sign in at `/admin/login`)
- **Demo User**: `student@nutriportal.local` / `User@1234` (sign in at `/login`)

*(Change demo credentials via `DEMO_ADMIN_PASSWORD` / `DEMO_USER_PASSWORD` or in the Admin Panel before any public deployment.)*

## Running Automated Tests
```bash
python -m unittest discover -s tests -v
```
