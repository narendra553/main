-- ============================================================================
-- MySQL Database Schema & Sample Data
-- Web-Based Community Health and Balanced Diet Awareness Portal
-- ============================================================================

CREATE DATABASE IF NOT EXISTS community_health_portal
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE community_health_portal;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Survey Responses Table (13-Question Community Survey)
CREATE TABLE IF NOT EXISTS survey_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    age_group VARCHAR(50) NOT NULL,
    occupation VARCHAR(80) NOT NULL,
    balanced_diet_knowledge VARCHAR(50) NOT NULL,
    fruit_vegetable_frequency VARCHAR(60) NOT NULL,
    breakfast_frequency VARCHAR(60) NOT NULL,
    known_nutrients TEXT NOT NULL,
    health_information_source VARCHAR(120) NOT NULL,
    nutrition_awareness VARCHAR(60) NOT NULL,
    website_interest VARCHAR(60) NOT NULL,
    preferred_features TEXT NOT NULL,
    preferred_language VARCHAR(60) NOT NULL,
    health_topics TEXT NOT NULL,
    suggestions TEXT NULL,
    submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_survey_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;

-- 3. Nutrition Information Table
CREATE TABLE IF NOT EXISTS nutrition (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    category VARCHAR(80) NOT NULL,
    description TEXT NOT NULL,
    food_sources TEXT NOT NULL,
    image VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 4. Healthy Recipes & Meal Suggestions Table
CREATE TABLE IF NOT EXISTS recipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    recipe_name VARCHAR(140) NOT NULL,
    ingredients TEXT NOT NULL,
    preparation_steps TEXT NOT NULL,
    category VARCHAR(60) NOT NULL,
    image VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- ============================================================================
-- Sample Nutrition Data (7 Core Sections)
-- ============================================================================
INSERT INTO nutrition (title, category, description, food_sources, image) VALUES
('Proteins — Body Building & Repair', 'Proteins', 'Proteins supply essential amino acids needed to build and repair muscles, organs, enzymes, and immune antibodies while promoting lasting satiety.', 'Lentils (dal), chickpeas, kidney beans, soy/tofu, eggs, low-fat curd, paneer, fish, skinless poultry, nuts, and seeds.', 'images/nutrient-proteins.png'),
('Carbohydrates — Primary Daily Energy', 'Carbohydrates', 'Complex carbohydrates deliver steady glucose to fuel the brain and muscles, while whole-grain fiber supports digestive health and balanced blood sugar.', 'Whole-wheat roti, brown rice, rolled oats, millets (ragi, jowar, bajra), quinoa, sweet potatoes, and legumes.', 'images/nutrient-carbs.png'),
('Vitamins — Immunity & Cellular Protection', 'Vitamins', 'Essential micronutrients such as Vitamins A, C, D, E, and B-complex regulate immunity, vision, energy metabolism, and skin and bone health.', 'Citrus fruits, guava, carrots, spinach, bell peppers, fortified milk, sunlight exposure (Vitamin D), eggs, and whole grains.', 'images/nutrient-vitamins.png'),
('Minerals — Bone, Blood & Nerve Function', 'Minerals', 'Minerals like calcium, iron, potassium, zinc, and magnesium maintain strong bones, oxygen transport in blood, fluid balance, and nerve signaling.', 'Ragi, milk/curd, sesame seeds, green leafy vegetables, lentils, bananas, pumpkin seeds, and iodized salt (in moderation).', 'images/nutrient-minerals.png'),
('Healthy Fats — Brain & Vitamin Absorption', 'Healthy fats', 'Unsaturated fats (omega-3 and monounsaturated fats) support heart health, brain development, hormone balance, and absorption of Vitamins A, D, E, and K.', 'Walnuts, flaxseeds, chia seeds, almonds, groundnut/mustard/olive oil, avocados, and fatty fish like sardines or mackerel.', 'images/nutrient-fats.png'),
('Fruits and Vegetables — Fiber & Antioxidants', 'Fruits and vegetables', 'Filling half of every meal plate with colorful vegetables and whole seasonal fruits provides protective phytonutrients, potassium, and gut-friendly fiber.', 'Spinach, broccoli, carrots, tomatoes, okra, cabbage, guava, papaya, oranges, bananas, apples, and seasonal berries.', 'images/nutrient-produce.png'),
('Balanced Diet — The Complete Plate Principle', 'Balanced diet information', 'A balanced diet combines 50% vegetables and fruits, 25% whole grains, and 25% lean or plant proteins alongside adequate water and limited added sugar and salt.', 'Daily combination of whole grains, pulses/lean proteins, colorful produce, low-fat dairy or fortified alternatives, and 2-3 liters of water.', 'images/hero-balanced-diet.png');

-- ============================================================================
-- Sample Healthy Recipes & Meal Suggestions
-- ============================================================================
INSERT INTO recipes (recipe_name, ingredients, preparation_steps, category, image) VALUES
('Oats & Berry Protein Bowl', '1/2 cup rolled oats, 1 cup low-fat milk or soy milk, 1 tbsp chia seeds, 1/2 sliced banana, handful of seasonal berries, 4 chopped almonds', '1. Simmer rolled oats with milk for 4-5 minutes until creamy.\n2. Stir in chia seeds for extra omega-3 and fiber.\n3. Top with banana slices, berries, and chopped almonds and serve warm.', 'Breakfast', 'images/meal-breakfast.png'),
('Savory Moong Dal Chilla (Lentil Crepes)', '1 cup soaked yellow moong dal, 1/4 cup grated carrot, 2 tbsp chopped spinach, 1/2 tsp cumin, pinch of turmeric, 1 tsp oil', '1. Blend soaked moong dal with ginger and water into a smooth batter.\n2. Fold in grated carrot, spinach, cumin, and turmeric.\n3. Pour onto a hot non-stick pan and cook 2 minutes per side until golden; serve with mint chutney.', 'Breakfast', 'images/recipe-moong-chilla.png'),
('Whole-Wheat Roti, Palak Dal & Curd Thali', '2 whole-wheat rotis, 1 bowl yellow toor/moong dal cooked with spinach, 1 cup cucumber-tomato salad, 1/2 cup plain curd', '1. Pressure-cook lentils with turmeric and stir in blanched chopped spinach.\n2. Temper lightly with garlic and cumin in 1 tsp oil.\n3. Serve hot with 2 whole-wheat rotis, fresh lemon-dressed salad, and plain curd.', 'Lunch', 'images/meal-lunch.png'),
('Brown Rice Chickpea Buddha Bowl', '1 cup cooked brown rice, 3/4 cup boiled chickpeas, roasted bell peppers & broccoli, 1 tbsp lemon-tahini or curd dressing', '1. Layer warm brown rice and spiced chickpeas in a bowl.\n2. Add steamed or lightly sautéed broccoli, carrots, and peppers.\n3. Drizzle with lemon-garlic curd dressing and sprinkle roasted sesame seeds.', 'Lunch', 'images/recipe-buddha-bowl.png'),
('Roasted Makhana & Chickpea Trail Mix', '1 cup dry-roasted fox nuts (makhana), 1/2 cup roasted chana, 1 tbsp pumpkin seeds, pinch of black pepper and chaat masala', '1. Dry-roast makhana on low heat for 5 minutes until crisp.\n2. Toss with roasted chickpeas, pumpkin seeds, and spices.\n3. Pair with a fresh guava or green tea for a protein-rich evening snack.', 'Evening Snacks', 'images/meal-snack.png'),
('Sprouted Moong & Veggie Chaat', '1 cup steamed green moong sprouts, 1 finely chopped tomato, 1/2 cucumber, 1/4 onion, fresh coriander, 1 tbsp lemon juice', '1. Steam moong sprouts for 4 minutes for easy digestion.\n2. Mix with chopped cucumber, tomato, onion, and coriander.\n3. Toss with lemon juice and a pinch of roasted cumin powder.', 'Evening Snacks', 'images/recipe-sprout-chaat.png'),
('Millet Khichdi with Seasonal Vegetables', '1/2 cup foxtail/barnyard millet, 1/4 cup split moong dal, 1 cup mixed carrots, peas & beans, 1/2 tsp turmeric, 1 tsp ghee/oil', '1. Rinse millet and moong dal thoroughly.\n2. Sauté cumin and mixed vegetables in 1 tsp oil/ghee, then add millet, dal, turmeric, and 3 cups water.\n3. Cook until soft and comforting; serve warm with lightly spiced buttermilk.', 'Dinner', 'images/meal-dinner.png'),
('Grilled Paneer/Tofu & Stir-Fried Greens', '120g paneer or firm tofu cubes, 1.5 cups broccoli, bell peppers & spinach, 1 tsp olive/mustard oil, garlic, black pepper, 1 small millet roti', '1. Lightly sear paneer or tofu cubes with turmeric and pepper.\n2. Toss garlic, broccoli, bell peppers, and spinach in the same pan for 3-4 minutes.\n3. Serve alongside 1 small millet roti for a light, high-protein dinner.', 'Dinner', 'images/recipe-grilled-paneer.png');

-- ============================================================================
-- Sample Community Survey Responses (for Demo Charts & Reports)
-- ============================================================================
INSERT INTO survey_responses (
    user_id, age_group, occupation, balanced_diet_knowledge,
    fruit_vegetable_frequency, breakfast_frequency, known_nutrients,
    health_information_source, nutrition_awareness, website_interest,
    preferred_features, preferred_language, health_topics, suggestions
) VALUES
(NULL, '18-25', 'Student', 'Yes', '3-5 times a week', 'Sometimes', 'Proteins, Carbohydrates, Vitamins', 'Internet / Websites', 'Very Important', 'Yes, Definitely', 'Balanced Diet Guide, Healthy Recipes, BMI & Calorie Info', 'English', 'Budget Healthy Meals, Fitness & Exercise', 'Include hostel and student-friendly quick recipes.'),
(NULL, '26-35', 'Employed / Professional', 'Somewhat', 'Occasionally', 'Rarely / Never', 'Proteins, Healthy Fats', 'Social Media', 'Very Important', 'Yes, Definitely', 'Meal Suggestions, Healthy Recipes, Expert Tips', 'English', 'Weight Management, Balanced Diet Basics', 'Weekly office lunchbox ideas would be really helpful.'),
(NULL, '18-25', 'Student', 'Yes', 'Daily', 'Always', 'Proteins, Carbohydrates, Vitamins, Minerals, Water', 'Healthcare Professionals', 'Very Important', 'Yes, Definitely', 'Balanced Diet Guide, Nutrition Quizzes, Healthy Recipes', 'Bilingual', 'Immunity & Vitamins, Balanced Diet Basics', 'Great initiative for campus nutrition awareness!'),
(NULL, '36-50', 'Homemaker', 'Somewhat', 'Daily', 'Always', 'Vitamins, Minerals, Fiber', 'Family & Friends', 'Important', 'Maybe', 'Healthy Recipes, Meal Suggestions', 'Hindi', 'Child & Senior Nutrition, Budget Healthy Meals', 'Simple seasonal meal plans for families please.'),
(NULL, '50+', 'Retired / Other', 'No', '3-5 times a week', 'Always', 'Vitamins, Minerals', 'Healthcare Professionals', 'Very Important', 'Yes, Definitely', 'Balanced Diet Guide, Meal Suggestions, Expert Tips', 'English', 'Child & Senior Nutrition, Immunity & Vitamins', 'Keep text clear and easy to read for senior citizens.');
