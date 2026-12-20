"""Database seed helper for initial demonstration data."""

import os
from werkzeug.security import generate_password_hash
from models import db, User, Nutrition, Recipe


NUTRITION_SEED = [
    {
        "title": "Proteins — Body Building & Repair",
        "category": "Proteins",
        "description": "Proteins supply essential amino acids needed to build and repair muscles, organs, enzymes, and immune antibodies while promoting lasting satiety.",
        "food_sources": "Lentils (dal), chickpeas, kidney beans, soy/tofu, eggs, low-fat curd, paneer, fish, skinless poultry, nuts, and seeds.",
        "image": "images/nutrient-proteins.png",
    },
    {
        "title": "Carbohydrates — Primary Daily Energy",
        "category": "Carbohydrates",
        "description": "Complex carbohydrates deliver steady glucose to fuel the brain and muscles, while whole-grain fiber supports digestive health and balanced blood sugar.",
        "food_sources": "Whole-wheat roti, brown rice, rolled oats, millets (ragi, jowar, bajra), quinoa, sweet potatoes, and legumes.",
        "image": "images/nutrient-carbs.png",
    },
    {
        "title": "Vitamins — Immunity & Cellular Protection",
        "category": "Vitamins",
        "description": "Essential micronutrients such as Vitamins A, C, D, E, and B-complex regulate immunity, vision, energy metabolism, and skin and bone health.",
        "food_sources": "Citrus fruits, guava, carrots, spinach, bell peppers, fortified milk, sunlight exposure (Vitamin D), eggs, and whole grains.",
        "image": "images/nutrient-vitamins.png",
    },
    {
        "title": "Minerals — Bone, Blood & Nerve Function",
        "category": "Minerals",
        "description": "Minerals like calcium, iron, potassium, zinc, and magnesium maintain strong bones, oxygen transport in blood, fluid balance, and nerve signaling.",
        "food_sources": "Ragi, milk/curd, sesame seeds, green leafy vegetables, lentils, bananas, pumpkin seeds, and iodized salt (in moderation).",
        "image": "images/nutrient-minerals.png",
    },
    {
        "title": "Healthy Fats — Brain & Vitamin Absorption",
        "category": "Healthy fats",
        "description": "Unsaturated fats (omega-3 and monounsaturated fats) support heart health, brain development, hormone balance, and absorption of Vitamins A, D, E, and K.",
        "food_sources": "Walnuts, flaxseeds, chia seeds, almonds, groundnut/mustard/olive oil, avocados, and fatty fish like sardines or mackerel.",
        "image": "images/nutrient-fats.png",
    },
    {
        "title": "Fruits and Vegetables — Fiber & Antioxidants",
        "category": "Fruits and vegetables",
        "description": "Filling half of every meal plate with colorful vegetables and whole seasonal fruits provides protective phytonutrients, potassium, and gut-friendly fiber.",
        "food_sources": "Spinach, broccoli, carrots, tomatoes, okra, cabbage, guava, papaya, oranges, bananas, apples, and seasonal berries.",
        "image": "images/nutrient-produce.png",
    },
    {
        "title": "Balanced Diet — The Complete Plate Principle",
        "category": "Balanced diet information",
        "description": "A balanced diet combines 50% vegetables and fruits, 25% whole grains, and 25% lean or plant proteins alongside adequate water and limited added sugar and salt.",
        "food_sources": "Daily combination of whole grains, pulses/lean proteins, colorful produce, low-fat dairy or fortified alternatives, and 2-3 liters of water.",
        "image": "images/hero-balanced-diet.png",
    },
]

RECIPES_SEED = [
    # ---- Breakfast (4) ----
    {
        "recipe_name": "Oats & Berry Protein Bowl",
        "category": "Breakfast",
        "ingredients": "1/2 cup rolled oats, 1 cup low-fat milk or soy milk, 1 tbsp chia seeds, 1/2 sliced banana, handful of seasonal berries, 4 chopped almonds",
        "preparation_steps": "1. Simmer rolled oats with milk for 4-5 minutes until creamy.\n2. Stir in chia seeds for extra omega-3 and fiber.\n3. Top with banana slices, berries, and chopped almonds and serve warm.",
        "image": "images/meal-breakfast.png",
        "video": "videos/recipe-oats-berry-protein-bowl.mp4",
    },
    {
        "recipe_name": "Savory Moong Dal Chilla (Lentil Crepes)",
        "category": "Breakfast",
        "ingredients": "1 cup soaked yellow moong dal, 1/4 cup grated carrot, 2 tbsp chopped spinach, 1/2 tsp cumin, pinch of turmeric, 1 tsp oil",
        "preparation_steps": "1. Blend soaked moong dal with ginger and water into a smooth batter.\n2. Fold in grated carrot, spinach, cumin, and turmeric.\n3. Pour onto a hot non-stick pan and cook 2 minutes per side until golden; serve with mint chutney.",
        "image": "images/recipe-moong-chilla.png",
        "video": "videos/recipe-moong-dal-chilla.mp4",
    },
    {
        "recipe_name": "Ragi Banana & Walnut Pancakes",
        "category": "Breakfast",
        "ingredients": "1/2 cup ragi (finger millet) flour, 1/4 cup whole-wheat flour, 1 ripe mashed banana, 1/2 cup milk or oat milk, 2 tbsp chopped walnuts, 1/2 tsp cinnamon, 1 tsp date syrup",
        "preparation_steps": "1. Mash the ripe banana in a bowl and whisk in milk, cinnamon, ragi flour, and whole-wheat flour until smooth.\n2. Pour ladles of batter onto a lightly greased skillet and cook 2 minutes per side over medium-low heat.\n3. Stack warm pancakes and top with fresh banana slices, toasted walnuts, and a light drizzle of date syrup.",
        "image": "images/recipe-ragi-pancakes.png",
        "video": "videos/recipe-ragi-banana-pancakes.mp4",
    },
    {
        "recipe_name": "Vegetable Poha with Peanuts & Sprouts",
        "category": "Breakfast",
        "ingredients": "1 cup thick flattened rice (poha), 1/4 cup green peas, 1/4 cup diced carrots, 2 tbsp roasted peanuts, 1/4 cup steamed moong sprouts, 1/2 tsp mustard seeds, curry leaves, turmeric, lemon juice",
        "preparation_steps": "1. Rinse thick poha gently in a strainer and let it soften for 4 minutes without clumping.\n2. Temper mustard seeds, curry leaves, green peas, and diced carrots with turmeric in 1 tsp oil until tender.\n3. Fold in softened poha, roasted peanuts, and steamed sprouts; finish with fresh coriander and lemon juice.",
        "image": "images/recipe-veg-poha.png",
        "video": "videos/recipe-vegetable-poha.mp4",
    },
    {
        "recipe_name": "Avocado & Spinach Whole-Grain Toast",
        "category": "Breakfast",
        "ingredients": "2 slices sprouted whole-grain bread, 1/2 ripe mashed avocado, 1 cup sautéed baby spinach, 1 soft-boiled egg or spiced tofu crumble, 1 tsp flaxseeds, pinch of chili flakes & lemon",
        "preparation_steps": "1. Toast sprouted whole-grain bread slices until golden and lightly sauté baby spinach with a pinch of garlic.\n2. Mash ripe avocado with fresh lemon juice and black pepper, then spread generously over the warm toast.\n3. Top with sautéed spinach, sliced soft-boiled egg or tofu crumble, flaxseeds, and chili flakes.",
        "image": "images/recipe-avocado-toast.png",
        "video": "videos/recipe-avocado-spinach-toast.mp4",
    },
    {
        "recipe_name": "Idli & Vegetable Sambar with Mint-Coconut Chutney",
        "category": "Breakfast",
        "ingredients": "3 soft steamed rice-lentil idlis, 1 bowl lentil drumstick-carrot sambar, 2 tbsp fresh mint-coconut chutney, 1/2 tsp mustard seeds, curry leaves",
        "preparation_steps": "1. Steam fermented rice-lentil idli batter in greased moulds for 10-12 minutes until light and fluffy.\n2. Simmer cooked toor dal with drumsticks, carrots, shallots, and aromatic sambar spices until rich.\n3. Blend fresh coconut, mint, roasted chana dal, and ginger into chutney; temper with mustard seeds and serve hot.",
        "image": "images/recipe-idli-sambar.png",
        "video": "videos/recipe-idli-sambar.mp4",
    },
    # ---- Lunch (6) ----
    {
        "recipe_name": "Whole-Wheat Roti, Palak Dal & Curd Thali",
        "category": "Lunch",
        "ingredients": "2 whole-wheat rotis, 1 bowl yellow toor/moong dal cooked with spinach, 1 cup cucumber-tomato salad, 1/2 cup plain curd",
        "preparation_steps": "1. Pressure-cook lentils with turmeric and stir in blanched chopped spinach.\n2. Temper lightly with garlic and cumin in 1 tsp oil.\n3. Serve hot with 2 whole-wheat rotis, fresh lemon-dressed salad, and plain curd.",
        "image": "images/meal-lunch.png",
        "video": "videos/recipe-roti-palak-dal-thali.mp4",
    },
    {
        "recipe_name": "Brown Rice Chickpea Buddha Bowl",
        "category": "Lunch",
        "ingredients": "1 cup cooked brown rice, 3/4 cup boiled chickpeas, roasted bell peppers & broccoli, 1 tbsp lemon-tahini or curd dressing",
        "preparation_steps": "1. Layer warm brown rice and spiced chickpeas in a bowl.\n2. Add steamed or lightly sautéed broccoli, carrots, and peppers.\n3. Drizzle with lemon-garlic curd dressing and sprinkle roasted sesame seeds.",
        "image": "images/recipe-buddha-bowl.png",
        "video": "videos/recipe-brown-rice-buddha-bowl.mp4",
    },
    {
        "recipe_name": "Quinoa & Rajma Power Salad Bowl",
        "category": "Lunch",
        "ingredients": "3/4 cup cooked tri-color quinoa, 3/4 cup boiled red kidney beans (rajma), 1/2 diced avocado, 1/3 cup sweet corn, cherry tomatoes, purple cabbage, lime-cilantro dressing",
        "preparation_steps": "1. Rinse and simmer quinoa in 1.5 cups water for 12-15 minutes until fluffy, then cool slightly.\n2. Combine quinoa with tender boiled rajma, sweet corn, halved cherry tomatoes, shredded purple cabbage, and diced avocado.\n3. Whisk lime juice, olive oil, roasted cumin, and fresh cilantro; toss right before serving.",
        "image": "images/recipe-quinoa-rajma.png",
        "video": "videos/recipe-quinoa-rajma-bowl.mp4",
    },
    {
        "recipe_name": "Ragi Mudde, Sambar & Stir-Fried Beans Platter",
        "category": "Lunch",
        "ingredients": "1/2 cup ragi flour, 1 bowl toor dal vegetable sambar, 1 cup chopped French beans, 2 tbsp grated coconut, 1 glass spiced buttermilk",
        "preparation_steps": "1. Whisk ragi flour into boiling water, stir continuously until glossy and cooked through, then shape into smooth warm balls.\n2. Simmer lentil sambar with drumsticks, carrots, and mild sambar spices until aromatic.\n3. Lightly sauté green beans with mustard seeds and grated coconut; serve together with spiced buttermilk.",
        "image": "images/recipe-ragi-sambar.png",
        "video": "videos/recipe-ragi-mudde-sambar.mp4",
    },
    {
        "recipe_name": "Mediterranean Falafel, Hummus & Tabouli Bowl",
        "category": "Lunch",
        "ingredients": "4 baked herb chickpea falafels, 1/2 cup whole-wheat couscous or bulgur, 2 tbsp creamy hummus, chopped parsley-tomato tabouli, cucumber slices, lemon-olive dressing",
        "preparation_steps": "1. Bake seasoned chickpea-herb falafel patties at 200°C for 18 minutes until crisp and golden outside.\n2. Fluff steamed whole-wheat couscous and toss fresh parsley, diced tomatoes, mint, and lemon for tabouli.\n3. Arrange falafels, couscous, tabouli, cucumber rounds, and a swirl of hummus in a bowl and drizzle with lemon-olive dressing.",
        "image": "images/recipe-falafel-bowl.png",
        "video": "videos/recipe-falafel-grain-bowl.mp4",
    },
    {
        "recipe_name": "Rajma Chawal with Cucumber Raita & Beetroot Salad",
        "category": "Lunch",
        "ingredients": "1 cup spiced tomato-onion red kidney beans (rajma), 3/4 cup steamed brown rice, 1/2 cup grated cucumber curd raita, 1/2 cup shredded beetroot-carrot salad",
        "preparation_steps": "1. Simmer pressure-cooked red kidney beans in a light tomato, onion, ginger, and cumin masala for 12 minutes.\n2. Whisk plain low-fat curd with grated cucumber, roasted cumin, and coriander for cooling raita.\n3. Serve hot rajma over steamed brown rice alongside cucumber raita and fresh lemon-tossed beetroot salad.",
        "image": "images/recipe-rajma-chawal.png",
        "video": "videos/recipe-rajma-chawal-raita.mp4",
    },
    # ---- Evening Snacks (6) ----
    {
        "recipe_name": "Roasted Makhana & Chickpea Trail Mix",
        "category": "Evening Snacks",
        "ingredients": "1 cup dry-roasted fox nuts (makhana), 1/2 cup roasted chana, 1 tbsp pumpkin seeds, pinch of black pepper and chaat masala",
        "preparation_steps": "1. Dry-roast makhana on low heat for 5 minutes until crisp.\n2. Toss with roasted chickpeas, pumpkin seeds, and spices.\n3. Pair with a fresh guava or green tea for a protein-rich evening snack.",
        "image": "images/meal-snack.png",
        "video": "videos/recipe-roasted-makhana-mix.mp4",
    },
    {
        "recipe_name": "Sprouted Moong & Veggie Chaat",
        "category": "Evening Snacks",
        "ingredients": "1 cup steamed green moong sprouts, 1 finely chopped tomato, 1/2 cucumber, 1/4 onion, fresh coriander, 1 tbsp lemon juice",
        "preparation_steps": "1. Steam moong sprouts for 4 minutes for easy digestion.\n2. Mix with chopped cucumber, tomato, onion, and coriander.\n3. Toss with lemon juice and a pinch of roasted cumin powder.",
        "image": "images/recipe-sprout-chaat.png",
        "video": "videos/recipe-sprouted-moong-chaat.mp4",
    },
    {
        "recipe_name": "Hummus with Rainbow Veggie Sticks & Whole-Wheat Pita",
        "category": "Evening Snacks",
        "ingredients": "1 cup boiled chickpeas, 2 tbsp sesame tahini, 1 clove roasted garlic, 2 tbsp lemon juice, 1 tbsp olive oil, carrot & cucumber & bell pepper sticks, 1 toasted whole-wheat pita",
        "preparation_steps": "1. Blend boiled chickpeas, tahini, roasted garlic, lemon juice, and chilled water until velvety smooth.\n2. Swirl the hummus in a shallow bowl and garnish with olive oil, paprika, and a few whole chickpeas.\n3. Slice fresh carrots, cucumbers, bell peppers, and warm toasted whole-wheat pita wedges for dipping.",
        "image": "images/recipe-hummus-veggies.png",
        "video": "videos/recipe-hummus-rainbow-veggies.mp4",
    },
    {
        "recipe_name": "Baked Sweet Potato & Avocado Chaat",
        "category": "Evening Snacks",
        "ingredients": "1 large sweet potato cubed, 1/2 ripe avocado diced, 3 tbsp pomegranate arils, 2 tbsp chopped red onion, fresh cilantro, 1/2 tsp roasted cumin, fresh lime juice",
        "preparation_steps": "1. Toss cubed sweet potato with 1 tsp olive oil and pinch of salt; bake or air-fry at 200°C for 18 minutes until golden.\n2. Transfer warm cubes to a mixing bowl and gently fold in diced avocado, red onion, and ruby pomegranate arils.\n3. Finish with roasted cumin powder, fresh cilantro, and a generous squeeze of lime juice.",
        "image": "images/recipe-sweet-potato-chaat.png",
        "video": "videos/recipe-sweet-potato-chaat.mp4",
    },
    {
        "recipe_name": "Baked Paneer Tikka Skewers with Bell Peppers",
        "category": "Evening Snacks",
        "ingredients": "120g low-fat paneer cubes, 1/2 cup red & yellow bell pepper squares, 1/4 cup onion petals, 2 tbsp spiced hung curd marinade, 1/2 tsp turmeric & garam masala, mint-coriander dip",
        "preparation_steps": "1. Whisk hung curd with ginger-garlic, turmeric, roasted cumin, and garam masala; coat paneer, peppers, and onion petals for 15 minutes.\n2. Thread onto skewers alternating paneer cubes with colorful bell peppers and onion.\n3. Bake or air-fry at 200°C for 12-14 minutes until lightly charred; serve warm with fresh mint dip and lime.",
        "image": "images/recipe-paneer-tikka.png",
        "video": "videos/recipe-paneer-tikka-skewers.mp4",
    },
    # ---- Dinner (4) ----
    {
        "recipe_name": "Millet Khichdi with Seasonal Vegetables",
        "category": "Dinner",
        "ingredients": "1/2 cup foxtail/barnyard millet, 1/4 cup split moong dal, 1 cup mixed carrots, peas & beans, 1/2 tsp turmeric, 1 tsp ghee/oil",
        "preparation_steps": "1. Rinse millet and moong dal thoroughly.\n2. Sauté cumin and mixed vegetables in 1 tsp oil/ghee, then add millet, dal, turmeric, and 3 cups water.\n3. Cook until soft and comforting; serve warm with lightly spiced buttermilk.",
        "image": "images/meal-dinner.png",
        "video": "videos/recipe-millet-khichdi.mp4",
    },
    {
        "recipe_name": "Grilled Paneer/Tofu & Stir-Fried Greens",
        "category": "Dinner",
        "ingredients": "120g paneer or firm tofu cubes, 1.5 cups broccoli, bell peppers & spinach, 1 tsp olive/mustard oil, garlic, black pepper, 1 small millet roti",
        "preparation_steps": "1. Lightly sear paneer or tofu cubes with turmeric and pepper.\n2. Toss garlic, broccoli, bell peppers, and spinach in the same pan for 3-4 minutes.\n3. Serve alongside 1 small millet roti for a light, high-protein dinner.",
        "image": "images/recipe-grilled-paneer.png",
        "video": "videos/recipe-grilled-paneer-greens.mp4",
    },
    {
        "recipe_name": "Spinach & Lentil Soup with Garlic Whole-Grain Toast",
        "category": "Dinner",
        "ingredients": "3/4 cup red lentils (masoor dal), 2 cups baby spinach, 1 chopped carrot, 1 tsp grated ginger, 2 garlic cloves, 1/2 tsp cumin, 2 slices whole-grain bread, pumpkin seeds",
        "preparation_steps": "1. Sauté minced garlic, ginger, cumin, and diced carrot in 1 tsp olive oil for 2 minutes until fragrant.\n2. Add rinsed red lentils and 3.5 cups vegetable broth or water; simmer 15 minutes until tender and blend lightly.\n3. Stir in fresh baby spinach until wilted, top with toasted pumpkin seeds, and serve hot with whole-grain garlic toast.",
        "image": "images/recipe-lentil-soup.png",
        "video": "videos/recipe-spinach-lentil-soup.mp4",
    },
    {
        "recipe_name": "Oats & Vegetable Uttapam with Coconut Chutney",
        "category": "Dinner",
        "ingredients": "1 cup ground rolled oats, 1/4 cup fine semolina, 1/2 cup low-fat curd, finely diced tomato & onion & capsicum, grated carrot, fresh coconut-mint chutney",
        "preparation_steps": "1. Whisk ground oats, semolina, curd, and water into a thick pourable batter and rest for 10 minutes.\n2. Ladle onto a warm skillet, press finely diced onion, tomato, capsicum, and carrot gently onto the surface.\n3. Drizzle a few drops of oil, cook covered 3 minutes per side until crisp and fluffy; serve with fresh coconut chutney.",
        "image": "images/recipe-oats-uttapam.png",
        "video": "videos/recipe-oats-veg-uttapam.mp4",
    },
]

LEGACY_IMAGE_UPGRADES = {
    "images/nutrient-proteins.svg": "images/hero-balanced-diet.png",
    "images/nutrient-carbs.svg": "images/meal-breakfast.png",
    "images/nutrient-vitamins.svg": "images/nutrition-banner.png",
    "images/nutrient-minerals.svg": "images/meal-snack.png",
    "images/nutrient-fats.svg": "images/nutrition-banner.png",
    "images/nutrient-produce.svg": "images/meal-lunch.png",
    "images/nutrient-balanced.svg": "images/hero-balanced-diet.png",
    "images/meal-breakfast.svg": "images/meal-breakfast.png",
    "images/meal-lunch.svg": "images/meal-lunch.png",
    "images/meal-snacks.svg": "images/meal-snack.png",
    "images/meal-dinner.svg": "images/meal-dinner.png",
}


def seed_initial_data():
    """Populate initial demo data, sync newly added seed items, and upgrade legacy SVG paths."""
    existing_nutrition = {row.title: row for row in Nutrition.query.all()}
    for item in NUTRITION_SEED:
        if item["title"] not in existing_nutrition:
            db.session.add(Nutrition(**item))
        else:
            row = existing_nutrition[item["title"]]
            if row.image in LEGACY_IMAGE_UPGRADES:
                row.image = LEGACY_IMAGE_UPGRADES[row.image]
            row.image = item["image"]

    existing_recipes = {row.recipe_name: row for row in Recipe.query.all()}
    for item in RECIPES_SEED:
        if item["recipe_name"] not in existing_recipes:
            db.session.add(Recipe(**item))
        else:
            row = existing_recipes[item["recipe_name"]]
            if row.image in LEGACY_IMAGE_UPGRADES:
                row.image = LEGACY_IMAGE_UPGRADES[row.image]
            row.image = item["image"]
            if not row.video and item.get("video"):
                row.video = item["video"]

    if User.query.count() == 0:
        admin_email = os.environ.get("DEMO_ADMIN_EMAIL", "admin@nutriportal.local")
        admin_pass = os.environ.get("DEMO_ADMIN_PASSWORD", "Admin@1234")
        user_email = os.environ.get("DEMO_USER_EMAIL", "student@nutriportal.local")
        user_pass = os.environ.get("DEMO_USER_PASSWORD", "User@1234")

        db.session.add(
            User(
                full_name="Portal Administrator",
                email=admin_email,
                password_hash=generate_password_hash(admin_pass),
                role="admin",
            )
        )
        db.session.add(
            User(
                full_name="Aarav Sharma",
                email=user_email,
                password_hash=generate_password_hash(user_pass),
                role="user",
            )
        )

    db.session.commit()
