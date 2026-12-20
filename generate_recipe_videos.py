"""AI Recipe Video Generator for NutriPortal.

Generates 64-second (1m 04s) widescreen MP4 cooking tutorial videos with:
- Smooth Ken Burns motion & multi-scene crossfade transitions
- Animated title reveal, sequential ingredient checklist, step-by-step cooking cards
- Tailored AI Chef Tips and Nutrition Highlight finale
- Synthesized warm melodic stereo background music with scene-transition chimes
"""

from __future__ import annotations

import argparse
import concurrent.futures
import math
import os
import re
import subprocess
import tempfile
import textwrap
import time
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

from seed import RECIPES_SEED

WIDTH = 854
HEIGHT = 480
FPS = 24
TOTAL_DURATION = 64.0  # > 1 minute (1:04)
TOTAL_FRAMES = int(TOTAL_DURATION * FPS)  # 1536 frames
SAMPLE_RATE = 44100

PROJECT_ROOT = Path(__file__).resolve().parent
STATIC_DIR = PROJECT_ROOT / "static"
VIDEOS_DIR = STATIC_DIR / "videos"

# Per-recipe metadata for AI Chef Tips, Prep info, and Nutrition Highlights
RECIPE_METADATA: dict[str, dict] = {
    "Oats & Berry Protein Bowl": {
        "prep": "10 mins  •  1 Serving  •  340 kcal",
        "highlights": ["High Soluble Fiber", "Omega-3 Rich", "Sustained Morning Energy"],
        "tips": [
            "Stir occasionally on low heat for the creamiest, lump-free oat texture.",
            "Let chia seeds bloom for 2 minutes so they absorb moisture and thicken nicely.",
            "Use fresh seasonal berries or lightly toasted almonds for extra crunch.",
        ],
    },
    "Savory Moong Dal Chilla (Lentil Crepes)": {
        "prep": "15 mins  •  2 Crepes  •  290 kcal",
        "highlights": ["Plant Protein Power", "Iron & Folate", "Low Glycemic Index"],
        "tips": [
            "Soak moong dal for at least 2 hours so it blends into a silky, pourable batter.",
            "Finely grating the carrots ensures the chilla cooks evenly without tearing.",
            "Cook on medium heat with just a few drops of oil for crisp golden edges.",
        ],
    },
    "Ragi Banana & Walnut Pancakes": {
        "prep": "15 mins  •  2 Servings  •  320 kcal",
        "highlights": ["Calcium-Rich Ragi", "Brain-Healthy Walnuts", "Naturally Sweetened"],
        "tips": [
            "Use a spotty ripe banana for natural sweetness without refined sugar.",
            "Wait until tiny bubbles form on top before flipping for fluffy pancakes.",
            "Lightly toast walnuts beforehand to unlock their rich nutty aroma.",
        ],
    },
    "Vegetable Poha with Peanuts & Sprouts": {
        "prep": "15 mins  •  2 Servings  •  285 kcal",
        "highlights": ["Light & Energizing", "Gut-Friendly Sprouts", "Vitamin C Boost"],
        "tips": [
            "Use thick poha and drain immediately after rinsing so grains stay fluffy.",
            "Sauté mustard seeds until they crackle before adding curry leaves and veggies.",
            "Add fresh lemon juice off the heat to maximize iron absorption from poha.",
        ],
    },
    "Whole-Wheat Roti, Palak Dal & Curd Thali": {
        "prep": "25 mins  •  1 Full Thali  •  460 kcal",
        "highlights": ["Complete Balanced Plate", "Probiotic Curd", "Iron & Plant Protein"],
        "tips": [
            "Blanch spinach briefly before adding so it keeps its bright emerald color.",
            "Keep the garlic-cumin tempering light to preserve heart-healthy balance.",
            "Pair with crisp cucumber-tomato salad to cover half your plate with produce.",
        ],
    },
    "Brown Rice Chickpea Buddha Bowl": {
        "prep": "20 mins  •  1 Bowl  •  430 kcal",
        "highlights": ["Whole-Grain Fiber", "Complete Plant Protein", "Antioxidant Veggies"],
        "tips": [
            "Fluff cooked brown rice with a fork so the base stays light and separate.",
            "Steam or sear broccoli just until vibrant green to lock in Vitamin C.",
            "Drizzle lemon-garlic dressing right before eating to keep veggies crisp.",
        ],
    },
    "Quinoa & Rajma Power Salad Bowl": {
        "prep": "20 mins  •  2 Bowls  •  410 kcal",
        "highlights": ["9 Essential Amino Acids", "Healthy Avocado Fats", "High Fiber"],
        "tips": [
            "Rinse quinoa thoroughly under cold water to remove natural bitter saponins.",
            "Let quinoa cool slightly before tossing so the avocado and greens stay fresh.",
            "Whisk lime juice and roasted cumin vigorously for a bright, zesty dressing.",
        ],
    },
    "Ragi Mudde, Sambar & Stir-Fried Beans Platter": {
        "prep": "25 mins  •  1 Platter  •  440 kcal",
        "highlights": ["Traditional Superfood", "High Calcium & Iron", "Cooling Buttermilk"],
        "tips": [
            "Whisk ragi flour steadily with a wooden spoon to keep the dough smooth.",
            "Simmer sambar gently so vegetables absorb the warm lentil and spice flavors.",
            "Finish sautéed green beans with fresh coconut for wholesome texture.",
        ],
    },
    "Roasted Makhana & Chickpea Trail Mix": {
        "prep": "10 mins  •  2 Servings  •  210 kcal",
        "highlights": ["Crunchy & Oil-Free", "Magnesium & Protein", "Smart Tea-Time Fuel"],
        "tips": [
            "Dry-roast makhana slowly on low heat until a piece snaps crisply between fingers.",
            "Toss spices while warm so the chaat masala and pepper cling evenly.",
            "Store leftovers in an airtight jar and enjoy alongside green tea or guava.",
        ],
    },
    "Sprouted Moong & Veggie Chaat": {
        "prep": "10 mins  •  2 Servings  •  195 kcal",
        "highlights": ["Enzyme-Rich Sprouts", "Hydrating Veggies", "Zero Added Oil"],
        "tips": [
            "Lightly steaming sprouts for 4 minutes keeps them crunchy yet easy to digest.",
            "Dice tomato, cucumber, and onion uniformly for balanced flavor in every bite.",
            "Toss with fresh lemon juice just before serving to keep the chaat crisp.",
        ],
    },
    "Hummus with Rainbow Veggie Sticks & Whole-Wheat Pita": {
        "prep": "15 mins  •  2 Servings  •  260 kcal",
        "highlights": ["Heart-Healthy Fats", "Phytonutrient Rainbow", "Plant Protein Dip"],
        "tips": [
            "Add a splash of ice-cold water while blending for extra-fluffy, silky hummus.",
            "Make a shallow swirl on top with a spoon to hold olive oil and paprika.",
            "Cut colorful veggies into uniform batons for effortless, crunchy dipping.",
        ],
    },
    "Baked Sweet Potato & Avocado Chaat": {
        "prep": "22 mins  •  2 Servings  •  275 kcal",
        "highlights": ["Beta-Carotene Rich", "Creamy Good Fats", "Antioxidant Pomegranate"],
        "tips": [
            "Spread sweet potato cubes in a single layer so edges caramelize nicely.",
            "Fold in ripe avocado gently at the end so the cubes stay creamy and intact.",
            "Pomegranate arils and fresh lime add a bright pop of Vitamin C and crunch.",
        ],
    },
    "Millet Khichdi with Seasonal Vegetables": {
        "prep": "25 mins  •  2 Servings  •  350 kcal",
        "highlights": ["Gluten-Free Millet", "Easy Evening Digestion", "One-Pot Comfort"],
        "tips": [
            "Rinse millet and dal well and soak for 15 minutes for fluffier khichdi.",
            "Sautéing cumin and veggies first builds a deeply comforting savory base.",
            "Serve warm with lightly spiced buttermilk for a soothing, balanced dinner.",
        ],
    },
    "Grilled Paneer/Tofu & Stir-Fried Greens": {
        "prep": "18 mins  •  1 Serving  •  360 kcal",
        "highlights": ["High Lean Protein", "Cruciferous Greens", "Low-Carb Evening Meal"],
        "tips": [
            "Pat paneer or tofu dry before searing so it develops a golden crust.",
            "Stir-fry broccoli and peppers on high heat briefly to retain crispness.",
            "Pair with one small millet roti for gentle, steady evening satiety.",
        ],
    },
    "Spinach & Lentil Soup with Garlic Whole-Grain Toast": {
        "prep": "22 mins  •  2 Servings  •  315 kcal",
        "highlights": ["Iron & Plant Protein", "Warm & Soothing", "Whole-Grain Crunch"],
        "tips": [
            "Toast cumin with garlic and ginger for 60 seconds to awaken rich aromatics.",
            "Blend half the soup for a velvety body while keeping hearty lentil texture.",
            "Stir in fresh spinach off the heat so it wilts gently without losing nutrients.",
        ],
    },
    "Oats & Vegetable Uttapam with Coconut Chutney": {
        "prep": "20 mins  •  2 Servings  •  330 kcal",
        "highlights": ["Heart-Healthy Oats", "Veggie-Loaded Dinner", "Light & Filling"],
        "tips": [
            "Resting the batter for 10 minutes lets oats and semolina hydrate evenly.",
            "Press diced veggies gently into the wet batter so they stay locked in.",
            "Cook covered on medium-low heat for a crisp base and fluffy interior.",
        ],
    },
    "Avocado & Spinach Whole-Grain Toast": {
        "prep": "10 mins  •  1 Serving  •  355 kcal",
        "highlights": ["Omega-3 Healthy Fats", "Whole-Grain Fiber", "Sustained Focus"],
        "tips": [
            "Use sprouted whole-grain bread for better mineral absorption and crunch.",
            "Squeeze fresh lemon into mashed avocado immediately to keep it bright green.",
            "Sprinkle ground flaxseeds on top for an effortless plant omega-3 boost.",
        ],
    },
    "Idli & Vegetable Sambar with Mint-Coconut Chutney": {
        "prep": "20 mins  •  1 Serving  •  310 kcal",
        "highlights": ["Fermented Gut Health", "Steamed & Oil-Free", "Light Plant Protein"],
        "tips": [
            "Steam idlis on medium-high heat and let them rest 2 minutes before unmoulding.",
            "Simmer drumsticks and carrots in sambar just until tender to keep nutrients intact.",
            "Add fresh mint leaves to coconut chutney for cooling aroma and antioxidants.",
        ],
    },
    "Mediterranean Falafel, Hummus & Tabouli Bowl": {
        "prep": "25 mins  •  1 Bowl  •  445 kcal",
        "highlights": ["Oven-Baked Plant Protein", "Heart-Healthy Herbs", "Mediterranean Balance"],
        "tips": [
            "Brush falafels lightly with olive oil before baking for a golden, crispy crust.",
            "Chop fresh parsley and mint finely so every forkful of tabouli bursts with flavor.",
            "Keep hummus chilled until plating for a creamy contrast with warm falafels.",
        ],
    },
    "Rajma Chawal with Cucumber Raita & Beetroot Salad": {
        "prep": "30 mins  •  1 Platter  •  470 kcal",
        "highlights": ["Complete Amino Acids", "Probiotic Cooling Raita", "Iron & Folate Rich"],
        "tips": [
            "Mash a spoonful of cooked rajma into the gravy for natural velvety thickness.",
            "Grate cucumber directly into whisked curd with roasted cumin for instant refreshment.",
            "Pair with raw lemon-dressed beetroot salad to add Vitamin C and crunch.",
        ],
    },
    "Greek Yogurt Parfait with Mango, Chia & Seeds": {
        "prep": "8 mins  •  1 Jar  •  245 kcal",
        "highlights": ["Probiotic Protein Boost", "Antioxidant Vitamins", "Naturally Sweet"],
        "tips": [
            "Choose plain unsweetened Greek yogurt so natural mango sweetness shines through.",
            "Pre-soak chia seeds for 10 minutes so they create a silky, gut-friendly gel.",
            "Add toasted oats granola right before serving to keep every spoonful crunchy.",
        ],
    },
    "Baked Paneer Tikka Skewers with Bell Peppers": {
        "prep": "25 mins  •  2 Skewers  •  295 kcal",
        "highlights": ["High Calcium & Protein", "Zero Deep-Frying", "Vitamin C Peppers"],
        "tips": [
            "Use thick hung curd so the spiced marinade clings cleanly to paneer cubes.",
            "Soak wooden skewers in water for 10 minutes beforehand so they do not scorch.",
            "Finish with a squeeze of fresh lime juice right out of the oven for vibrant zing.",
        ],
    },
    "Moong Dal & Bottle Gourd Stew with Jowar Roti": {
        "prep": "25 mins  •  2 Servings  •  340 kcal",
        "highlights": ["Hydrating & Light", "Gluten-Free Jowar", "Restful Digestion"],
        "tips": [
            "Peel and cube tender bottle gourd evenly so it melts right into the moong dal.",
            "A light cumin and ginger tempering adds gentle warmth without excess oil.",
            "Knead jowar flour with warm water for soft, pliable gluten-free rotis.",
        ],
    },
    "Whole-Wheat Veggie Stir-Fry Noodles with Edamame": {
        "prep": "15 mins  •  2 Servings  •  365 kcal",
        "highlights": ["Colorful Veggie Crunch", "Plant Protein Edamame", "Quick 15-Min Dinner"],
        "tips": [
            "Rinse cooked whole-wheat noodles briefly in cold water so they stay non-sticky.",
            "Keep the pan hot and stir-fry veggies fast for crisp-tender restaurant texture.",
            "Finish with toasted sesame oil off the heat to preserve its nutty aroma.",
        ],
    },
}

CATEGORY_THEMES: dict[str, dict] = {
    "Breakfast": {
        "accent": (245, 158, 11),     # Warm amber gold
        "brand": (15, 118, 110),      # Deep emerald teal
        "soft": (254, 243, 199),
        "chords": [
            [261.63, 329.63, 392.00, 493.88],  # Cmaj7
            [220.00, 261.63, 329.63, 392.00],  # Am7
            [174.61, 220.00, 261.63, 329.63],  # Fmaj7
            [196.00, 246.94, 293.66, 392.00],  # G6
        ],
        "bpm": 108,
    },
    "Lunch": {
        "accent": (16, 185, 129),     # Fresh emerald
        "brand": (13, 94, 88),
        "soft": (209, 250, 229),
        "chords": [
            [174.61, 220.00, 261.63, 329.63],  # Fmaj7
            [196.00, 246.94, 293.66, 349.23],  # G7
            [220.00, 261.63, 329.63, 392.00],  # Am7
            [261.63, 329.63, 392.00, 440.00],  # C6
        ],
        "bpm": 100,
    },
    "Evening Snacks": {
        "accent": (249, 115, 22),     # Sunset orange
        "brand": (15, 118, 110),
        "soft": (255, 237, 213),
        "chords": [
            [196.00, 246.94, 293.66, 369.99],  # Gmaj7
            [164.81, 196.00, 246.94, 293.66],  # Em7
            [261.63, 329.63, 392.00, 493.88],  # Cmaj7
            [293.66, 369.99, 440.00, 523.25],  # D7
        ],
        "bpm": 112,
    },
    "Dinner": {
        "accent": (56, 189, 248),     # Calm sky blue / warm gold mix
        "brand": (15, 92, 96),
        "soft": (224, 242, 254),
        "chords": [
            [293.66, 369.99, 440.00, 554.37],  # Dmaj7
            [246.94, 293.66, 369.99, 440.00],  # Bm7
            [196.00, 246.94, 293.66, 369.99],  # Gmaj7
            [220.00, 277.18, 329.63, 392.00],  # A7
        ],
        "bpm": 92,
    },
}


def _load_font(size: int, bold: bool = False, semibold: bool = False) -> ImageFont.FreeTypeFont:
    fonts_dir = Path(r"C:\Windows\Fonts")
    candidates = []
    if bold:
        candidates = ["segoeuib.ttf", "arialbd.ttf", "calibrib.ttf"]
    elif semibold:
        candidates = ["seguisb.ttf", "segoeuib.ttf", "arialbd.ttf"]
    else:
        candidates = ["segoeui.ttf", "arial.ttf", "calibri.ttf"]
    for name in candidates:
        p = fonts_dir / name
        if p.exists():
            return ImageFont.truetype(str(p), size=size)
    return ImageFont.load_default()


def _ease_out_cubic(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return 1.0 - (1.0 - x) ** 3


def _ease_in_out_sine(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return -(math.cos(math.pi * x) - 1.0) / 2.0


def _parse_steps(raw_steps: str) -> list[str]:
    lines = [line.strip() for line in raw_steps.strip().splitlines() if line.strip()]
    cleaned = [re.sub(r"^\d+[\.\)]\s*", "", line) for line in lines]
    while len(cleaned) < 3:
        cleaned.append("Plate neatly and enjoy your freshly prepared balanced meal.")
    return cleaned[:3]


def _parse_ingredients(raw_ing: str) -> list[str]:
    return [item.strip() for item in raw_ing.split(",") if item.strip()][:8]


def _ken_burns(src_img: Image.Image, progress: float, mode: str) -> Image.Image:
    """Return a WIDTH x HEIGHT cropped/resized frame with smooth Ken Burns camera motion."""
    sw, sh = src_img.size
    target_ratio = WIDTH / HEIGHT
    # Base crop that fills 16:9
    if sw / sh > target_ratio:
        base_h = sh
        base_w = int(sh * target_ratio)
    else:
        base_w = sw
        base_h = int(sw / target_ratio)

    t = _ease_in_out_sine(progress)
    if mode == "zoom_in":
        scale = 1.0 + 0.14 * t
        cx_frac, cy_frac = 0.50 + 0.02 * t, 0.50 - 0.02 * t
    elif mode == "pan_right":
        scale = 1.15
        cx_frac, cy_frac = 0.44 + 0.12 * t, 0.50
    elif mode == "zoom_out":
        scale = 1.16 - 0.14 * t
        cx_frac, cy_frac = 0.52 - 0.04 * t, 0.48 + 0.03 * t
    elif mode == "pan_left":
        scale = 1.15
        cx_frac, cy_frac = 0.56 - 0.12 * t, 0.49 + 0.02 * t
    elif mode == "diag_zoom":
        scale = 1.04 + 0.12 * t
        cx_frac, cy_frac = 0.46 + 0.08 * t, 0.54 - 0.08 * t
    else:
        scale = 1.12 - 0.10 * t
        cx_frac, cy_frac = 0.50, 0.50

    crop_w = int(base_w / scale)
    crop_h = int(base_h / scale)
    cx = int(sw * cx_frac)
    cy = int(sh * cy_frac)
    x0 = max(0, min(sw - crop_w, cx - crop_w // 2))
    y0 = max(0, min(sh - crop_h, cy - crop_h // 2))
    cropped = src_img.crop((x0, y0, x0 + crop_w, y0 + crop_h))
    return cropped.resize((WIDTH, HEIGHT), Image.Resampling.BILINEAR)


def _make_gradient_overlay(style: str = "bottom") -> Image.Image:
    """Create a cached RGBA dark vignette / gradient mask for crisp text legibility."""
    arr = np.zeros((HEIGHT, WIDTH, 4), dtype=np.uint8)
    y = np.linspace(0.0, 1.0, HEIGHT)[:, None]
    x = np.linspace(0.0, 1.0, WIDTH)[None, :]

    if style == "bottom":
        # Rich dark emerald-black gradient rising from bottom + gentle top tint
        alpha = np.clip((y - 0.25) / 0.75, 0.0, 1.0) ** 1.35 * 225 + np.clip((0.22 - y) / 0.22, 0.0, 1.0) * 115
        arr[:, :, 0] = 6
        arr[:, :, 1] = 24
        arr[:, :, 2] = 22
        arr[:, :, 3] = np.clip(alpha, 0, 235).astype(np.uint8)
    elif style == "split":
        # Full dark-emerald studio backdrop
        alpha = 185 + 45 * x
        arr[:, :, 0] = 8
        arr[:, :, 1] = 28
        arr[:, :, 2] = 26
        arr[:, :, 3] = np.clip(alpha, 0, 235).astype(np.uint8)
    elif style == "step":
        # Strong left/bottom readability gradient for step cards
        left_grad = np.clip((0.72 - x) / 0.72, 0.0, 1.0) * 160
        bot_grad = np.clip((y - 0.30) / 0.70, 0.0, 1.0) ** 1.2 * 215
        top_grad = np.clip((0.22 - y) / 0.22, 0.0, 1.0) * 110
        alpha = np.maximum(np.maximum(left_grad, bot_grad), top_grad)
        arr[:, :, 0] = 7
        arr[:, :, 1] = 22
        arr[:, :, 2] = 20
        arr[:, :, 3] = np.clip(alpha, 0, 228).astype(np.uint8)
    else:  # outro
        dx = (x - 0.5) * 1.4
        dy = (y - 0.5) * 1.4
        vignette = np.clip(np.sqrt(dx * dx + dy * dy), 0.0, 1.0) * 145
        center_dim = 115
        arr[:, :, 0] = 7
        arr[:, :, 1] = 26
        arr[:, :, 2] = 24
        arr[:, :, 3] = np.clip(center_dim + vignette * 0.65, 0, 215).astype(np.uint8)
    return Image.fromarray(arr)


def _draw_rounded_pill(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int, int, int],
    fill: tuple[int, int, int, int],
    radius: int = 16,
    outline: tuple[int, int, int, int] | None = None,
    width: int = 1,
) -> None:
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def _draw_particles(overlay: Image.Image, time_s: float, accent: tuple[int, int, int], seed: int) -> None:
    """Draw gentle floating warm bokeh/steam particles for lively motion."""
    draw = ImageDraw.Draw(overlay, "RGBA")
    for i in range(14):
        phase = (seed * 1.37 + i * 2.19) % 10.0
        px = int(((i * 73 + seed * 31) % WIDTH + math.sin(time_s * 0.7 + phase) * 28) % WIDTH)
        py = int((HEIGHT - ((time_s * (18 + (i % 5) * 6) + i * 47) % (HEIGHT + 40))) % (HEIGHT + 40) - 20)
        r = 3 + (i % 4) * 2
        alpha = int(28 + 22 * (0.5 + 0.5 * math.sin(time_s * 1.8 + phase)))
        color = (accent[0], accent[1], accent[2], alpha) if i % 3 == 0 else (255, 255, 255, alpha)
        draw.ellipse((px - r, py - r, px + r, py + r), fill=color)


def _draw_progress_bar(
    base_img: Image.Image,
    time_s: float,
    accent: tuple[int, int, int],
    brand: tuple[int, int, int],
    font_xs: ImageFont.FreeTypeFont,
) -> Image.Image:
    """Draw sleek bottom timeline progress bar + live timestamp via proper alpha compositing."""
    ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(ov, "RGBA")
    bar_h = 6
    y0 = HEIGHT - bar_h
    draw.rectangle((0, y0, WIDTH, HEIGHT), fill=(255, 255, 255, 55))
    fill_w = int(WIDTH * min(1.0, max(0.0, time_s / TOTAL_DURATION)))
    if fill_w > 0:
        draw.rectangle((0, y0, fill_w, HEIGHT), fill=(accent[0], accent[1], accent[2], 245))
    # Scene tick marks
    for mark in (10.0, 24.0, 34.0, 44.0, 54.0):
        mx = int(WIDTH * (mark / TOTAL_DURATION))
        draw.rectangle((mx - 1, y0, mx + 1, HEIGHT), fill=(15, 23, 42, 180))

    # Top-right live timer pill
    cur_sec = int(min(TOTAL_DURATION, time_s))
    tot_sec = int(TOTAL_DURATION)
    timer_text = f"{cur_sec // 60}:{cur_sec % 60:02d} / {tot_sec // 60}:{tot_sec % 60:02d}"
    _draw_rounded_pill(draw, (WIDTH - 128, 18, WIDTH - 20, 46), fill=(10, 28, 26, 195), radius=14, outline=(255, 255, 255, 65))
    draw.ellipse((WIDTH - 116, 28, WIDTH - 108, 36), fill=(239, 68, 68, 240))
    draw.text((WIDTH - 101, 23), timer_text, font=font_xs, fill=(241, 245, 249, 245))
    return Image.alpha_composite(base_img, ov)


def _synthesize_audio(wav_path: Path, category: str, recipe_idx: int) -> None:
    """Synthesize a pleasant 64-second stereo acoustic-electric cooking soundtrack with transition chimes."""
    theme = CATEGORY_THEMES.get(category, CATEGORY_THEMES["Breakfast"])
    chords = theme["chords"]
    bpm = theme["bpm"]
    beat_dur = 60.0 / bpm
    n_samples = int(TOTAL_DURATION * SAMPLE_RATE)
    t = np.arange(n_samples, dtype=np.float32) / SAMPLE_RATE

    left = np.zeros(n_samples, dtype=np.float32)
    right = np.zeros(n_samples, dtype=np.float32)

    # Slight harmonic pitch shift per recipe so every recipe sounds subtly unique
    detune = 2.0 ** (((recipe_idx % 5) - 2) * 0.5 / 12.0)

    # 1. Warm Rhodes-like chord pad (changes every 4 beats)
    bar_dur = beat_dur * 4.0
    n_bars = int(math.ceil(TOTAL_DURATION / bar_dur))
    for bar in range(n_bars):
        start_s = bar * bar_dur
        end_s = min(TOTAL_DURATION, start_s + bar_dur)
        i0 = int(start_s * SAMPLE_RATE)
        i1 = int(end_s * SAMPLE_RATE)
        if i1 <= i0:
            continue
        lt = np.arange(i1 - i0, dtype=np.float32) / SAMPLE_RATE
        # Smooth attack + gentle decay envelope
        env = np.minimum(1.0, lt / 0.08) * np.exp(-lt * 0.45)
        chord = chords[bar % len(chords)]
        pad = np.zeros(i1 - i0, dtype=np.float32)
        for k, freq in enumerate(chord):
            f = freq * detune
            pad += 0.28 * np.sin(2.0 * np.pi * f * lt) + 0.08 * np.sin(2.0 * np.pi * (2.0 * f) * lt)
        # Soft bass root note an octave below
        bass_f = chord[0] * 0.5 * detune
        bass_env = np.minimum(1.0, lt / 0.04) * np.exp(-lt * 0.85)
        bass = 0.24 * np.sin(2.0 * np.pi * bass_f * lt) * bass_env

        left[i0:i1] += (pad * env * 0.52 + bass)
        right[i0:i1] += (pad * env * 0.48 + bass)

    # 2. Gentle marimba / plucked melody arpeggio every half-beat
    step_dur = beat_dur * 0.5
    n_steps = int(TOTAL_DURATION / step_dur)
    pattern = [0, 2, 1, 3, 2, 3, 1, 2]
    for s_idx in range(n_steps):
        if s_idx % 8 in (3, 7):  # Musical breathing room
            continue
        start_s = s_idx * step_dur
        note_len = min(0.55, TOTAL_DURATION - start_s)
        if note_len <= 0.05:
            continue
        i0 = int(start_s * SAMPLE_RATE)
        i1 = i0 + int(note_len * SAMPLE_RATE)
        lt = np.arange(i1 - i0, dtype=np.float32) / SAMPLE_RATE
        bar = int(start_s / bar_dur)
        chord = chords[bar % len(chords)]
        note_f = chord[pattern[s_idx % len(pattern)] % len(chord)] * 2.0 * detune
        env = np.minimum(1.0, lt / 0.012) * np.exp(-lt * 6.5)
        tone = (0.16 * np.sin(2.0 * np.pi * note_f * lt) + 0.04 * np.sin(2.0 * np.pi * 3.0 * note_f * lt)) * env
        pan = 0.35 + 0.30 * ((s_idx % 2) == 0)
        left[i0:i1] += tone * pan
        right[i0:i1] += tone * (1.0 - pan)

    # 3. Delicate scene-transition bell chimes (10s, 24s, 34s, 44s, 54s)
    for chime_s in (10.0, 24.0, 34.0, 44.0, 54.0):
        i0 = int(chime_s * SAMPLE_RATE)
        dur_c = 1.4
        i1 = min(n_samples, i0 + int(dur_c * SAMPLE_RATE))
        if i1 <= i0:
            continue
        lt = np.arange(i1 - i0, dtype=np.float32) / SAMPLE_RATE
        env = np.minimum(1.0, lt / 0.01) * np.exp(-lt * 3.2)
        bell = (
            0.14 * np.sin(2.0 * np.pi * 880.0 * detune * lt)
            + 0.08 * np.sin(2.0 * np.pi * 1318.5 * detune * lt)
        ) * env
        left[i0:i1] += bell * 0.9
        right[i0:i1] += bell * 1.1

    # Global smooth fade-in (1.2s) and fade-out (2.5s)
    fade_in_n = int(1.2 * SAMPLE_RATE)
    fade_out_n = int(2.5 * SAMPLE_RATE)
    fade_in = np.linspace(0.0, 1.0, fade_in_n, dtype=np.float32)
    fade_out = np.linspace(1.0, 0.0, fade_out_n, dtype=np.float32)
    left[:fade_in_n] *= fade_in
    right[:fade_in_n] *= fade_in
    left[-fade_out_n:] *= fade_out
    right[-fade_out_n:] *= fade_out

    # Normalize gently to comfortable volume
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    gain = 0.55 / peak
    stereo = np.stack([left * gain, right * gain], axis=1)
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)

    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


def render_recipe_video(task: tuple[int, dict]) -> tuple[str, float, int]:
    """Render one 64-second AI recipe video to MP4 and return (video_rel_path, elapsed_s, bytes)."""
    idx, recipe = task
    t0 = time.perf_counter()

    recipe_name = recipe["recipe_name"]
    category = recipe["category"]
    image_rel = recipe["image"]
    video_rel = recipe["video"]

    img_path = STATIC_DIR / image_rel
    out_path = STATIC_DIR / video_rel
    out_path.parent.mkdir(parents=True, exist_ok=True)

    meta = RECIPE_METADATA.get(
        recipe_name,
        {
            "prep": "20 mins  •  2 Servings  •  Balanced Meal",
            "highlights": ["Nutrient Dense", "Wholesome Ingredients", "Balanced Diet"],
            "tips": [
                "Prepare and measure all fresh ingredients before heating the pan.",
                "Cook gently over medium heat to preserve vitamins and bright natural flavor.",
                "Serve fresh and pair with plenty of hydration for optimal nutrition.",
            ],
        },
    )
    theme = CATEGORY_THEMES.get(category, CATEGORY_THEMES["Breakfast"])
    accent = theme["accent"]
    brand = theme["brand"]

    steps = _parse_steps(recipe["preparation_steps"])
    ingredients = _parse_ingredients(recipe["ingredients"])
    tips = meta["tips"]
    highlights = meta["highlights"]
    prep_info = meta["prep"]

    # Load and prepare source photography (vivid & warm)
    src_img = Image.open(img_path).convert("RGB")
    src_img = ImageEnhance.Contrast(src_img).enhance(1.06)
    src_img = ImageEnhance.Color(src_img).enhance(1.08)

    # Blurred background variant for Ingredients split-screen
    bg_blur = src_img.resize((WIDTH, HEIGHT), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(radius=14))
    bg_blur = ImageEnhance.Brightness(bg_blur).enhance(0.45)

    # Precompute gradient masks
    grad_bottom = _make_gradient_overlay("bottom")
    grad_split = _make_gradient_overlay("split")
    grad_step = _make_gradient_overlay("step")
    grad_outro = _make_gradient_overlay("outro")

    # Fonts
    font_title = _load_font(36, bold=True)
    font_h2 = _load_font(26, bold=True)
    font_step_body = _load_font(22, semibold=True)
    font_body = _load_font(17, semibold=False)
    font_body_bold = _load_font(17, bold=True)
    font_small = _load_font(14, semibold=True)
    font_xs = _load_font(13, semibold=True)

    # Rounded mask for inset card in Ingredients scene
    inset_w, inset_h = 330, 340
    inset_mask = Image.new("L", (inset_w, inset_h), 0)
    ImageDraw.Draw(inset_mask).rounded_rectangle((0, 0, inset_w, inset_h), radius=22, fill=255)

    # Pre-wrap texts
    title_lines = textwrap.wrap(recipe_name, width=32)[:2]
    step_wrapped = [textwrap.wrap(s, width=58)[:3] for s in steps]
    tip_wrapped = [textwrap.wrap(f"AI Chef Tip: {tip}", width=74)[:2] for tip in tips]

    def render_scene(scene_id: int, local_t: float, scene_dur: float, global_t: float) -> Image.Image:
        prog = max(0.0, min(1.0, local_t / scene_dur))

        if scene_id == 0:
            # SCENE 1: Cinematic Intro (0 - 10s)
            frame = _ken_burns(src_img, prog, "zoom_in").convert("RGBA")
            frame = Image.alpha_composite(frame, grad_bottom)
            ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
            _draw_particles(ov, global_t, accent, idx)
            d = ImageDraw.Draw(ov, "RGBA")

            reveal = _ease_out_cubic(min(1.0, local_t / 1.1))
            y_shift = int((1.0 - reveal) * 28)
            a_main = int(255 * reveal)

            # Top-left NutriPortal AI Kitchen badge
            _draw_rounded_pill(d, (28, 18, 250, 48), fill=(brand[0], brand[1], brand[2], 225), radius=15, outline=(255, 255, 255, 65))
            d.text((44, 24), "NUTRIPORTAL  •  AI KITCHEN", font=font_xs, fill=(255, 255, 255, 245))

            # Category pill
            cat_label = f"{category.upper()}  RECIPE  GUIDE"
            cat_w = int(d.textlength(cat_label, font=font_small)) + 34
            cat_y = 250 + y_shift
            _draw_rounded_pill(d, (36, cat_y, 36 + cat_w, cat_y + 32), fill=(accent[0], accent[1], accent[2], min(240, a_main)), radius=16)
            d.text((53, cat_y + 6), cat_label, font=font_small, fill=(15, 23, 42, a_main))

            # Recipe Title
            ty = cat_y + 44
            for line in title_lines:
                d.text((38, ty + 2), line, font=font_title, fill=(0, 0, 0, int(a_main * 0.5)))
                d.text((36, ty), line, font=font_title, fill=(255, 255, 255, a_main))
                ty += 44

            # Prep info bar
            sub_reveal = _ease_out_cubic(max(0.0, min(1.0, (local_t - 0.6) / 0.9)))
            a_sub = int(240 * sub_reveal)
            if a_sub > 5:
                d.text((38, ty + 8), prep_info, font=font_body, fill=(226, 232, 240, a_sub))

            return Image.alpha_composite(frame, ov)

        elif scene_id == 1:
            # SCENE 2: Ingredients Showcase (10 - 24s)
            frame = bg_blur.convert("RGBA")
            frame = Image.alpha_composite(frame, grad_split)
            ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
            _draw_particles(ov, global_t, accent, idx + 11)
            d = ImageDraw.Draw(ov, "RGBA")

            # Left animated dish card with gentle pan
            dish_pan = _ken_burns(src_img, prog, "pan_right")
            # Center-crop square-ish portion for inset
            dx0 = (WIDTH - inset_w) // 2
            dy0 = (HEIGHT - inset_h) // 2
            inset_crop = dish_pan.crop((dx0, dy0, dx0 + inset_w, dy0 + inset_h)).convert("RGBA")
            # Frame border
            _draw_rounded_pill(d, (26, 66, 26 + inset_w + 8, 66 + inset_h + 8), fill=(255, 255, 255, 28), radius=25, outline=(accent[0], accent[1], accent[2], 160), width=2)
            ov.paste(inset_crop, (30, 70), inset_mask)

            # Mini caption under left card
            _draw_rounded_pill(d, (42, 366, 348, 398), fill=(10, 28, 26, 210), radius=12)
            short_title = recipe_name if len(recipe_name) <= 32 else recipe_name[:29] + "..."
            d.text((54, 373), short_title, font=font_small, fill=(255, 255, 255, 245))

            # Right panel: Fresh Ingredients Checklist
            rx = 392
            _draw_rounded_pill(d, (rx, 24, rx + 210, 54), fill=(accent[0], accent[1], accent[2], 235), radius=15)
            d.text((rx + 18, 30), "FRESH INGREDIENTS", font=font_small, fill=(15, 23, 42, 255))
            d.text((rx, 64), "What You'll Need", font=font_h2, fill=(255, 255, 255, 250))

            # Sequentially animate ingredients in
            iy = 108
            n_ing = len(ingredients)
            for i_idx, item in enumerate(ingredients):
                appear_t = 0.5 + i_idx * (8.5 / max(n_ing, 1))
                anim = _ease_out_cubic(max(0.0, min(1.0, (local_t - appear_t) / 0.55)))
                if anim <= 0.01:
                    continue
                x_off = int((1.0 - anim) * 26)
                a_i = int(250 * anim)
                # Row card
                _draw_rounded_pill(
                    d,
                    (rx + x_off, iy, WIDTH - 26 + x_off, iy + 36),
                    fill=(255, 255, 255, int(22 * anim)),
                    radius=10,
                    outline=(255, 255, 255, int(40 * anim)),
                )
                # Numbered circle badge
                d.ellipse((rx + 10 + x_off, iy + 7, rx + 32 + x_off, iy + 29), fill=(brand[0], brand[1], brand[2], a_i))
                d.text((rx + 17 + x_off, iy + 10), str(i_idx + 1), font=font_xs, fill=(255, 255, 255, a_i))
                label = item if len(item) <= 44 else item[:41] + "..."
                d.text((rx + 42 + x_off, iy + 8), label, font=font_body, fill=(241, 245, 249, a_i))
                iy += 43
                if iy > HEIGHT - 54:
                    break

            return Image.alpha_composite(frame, ov)

        elif scene_id in (2, 3, 4):
            # SCENES 3, 4, 5: Cooking Steps 1, 2, 3 (10s each = 30s total)
            step_idx = scene_id - 2
            modes = ["pan_left", "zoom_out", "diag_zoom"]
            frame = _ken_burns(src_img, prog, modes[step_idx]).convert("RGBA")
            frame = Image.alpha_composite(frame, grad_step)
            ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
            _draw_particles(ov, global_t, accent, idx + 30 + step_idx * 7)
            d = ImageDraw.Draw(ov, "RGBA")

            reveal = _ease_out_cubic(min(1.0, local_t / 0.75))
            y_off = int((1.0 - reveal) * 20)
            a_m = int(255 * reveal)

            # Top-left Step Indicator pills (Step 1, 2, 3 stepper)
            sx = 28
            for s_num in range(3):
                active = s_num == step_idx
                done = s_num < step_idx
                pill_fill = (accent[0], accent[1], accent[2], 240) if active else ((16, 185, 129, 200) if done else (15, 23, 42, 165))
                txt_col = (15, 23, 42, 255) if active else (241, 245, 249, 230)
                lbl = f"STEP {s_num + 1}" + ("  ✓" if done else "")
                pw = int(d.textlength(lbl, font=font_xs)) + 26
                _draw_rounded_pill(d, (sx, 18, sx + pw, 46), fill=pill_fill, radius=14, outline=(255, 255, 255, 50))
                d.text((sx + 13, 24), lbl, font=font_xs, fill=txt_col)
                sx += pw + 10

            # Main frosted cooking instruction card (lower area)
            card_top = 212 + y_off
            card_bot = 446 + y_off
            _draw_rounded_pill(
                d,
                (28, card_top, WIDTH - 28, card_bot),
                fill=(10, 26, 25, int(218 * reveal)),
                radius=22,
                outline=(accent[0], accent[1], accent[2], int(150 * reveal)),
                width=2,
            )

            # Header inside card: STEP X OF 3 + Step Progress Bar
            d.text((52, card_top + 18), f"STEP {step_idx + 1} OF 3  •  {recipe_name.upper()[:34]}", font=font_small, fill=(accent[0], accent[1], accent[2], a_m))

            # Animated step progress bar inside card
            pb_x0, pb_x1 = 52, WIDTH - 52
            pb_y = card_top + 44
            d.rounded_rectangle((pb_x0, pb_y, pb_x1, pb_y + 6), radius=3, fill=(255, 255, 255, 40))
            fill_x = pb_x0 + int((pb_x1 - pb_x0) * prog)
            if fill_x > pb_x0 + 4:
                d.rounded_rectangle((pb_x0, pb_y, fill_x, pb_y + 6), radius=3, fill=(accent[0], accent[1], accent[2], 240))

            # Step instruction lines
            ly = card_top + 64
            for line in step_wrapped[step_idx]:
                d.text((52, ly), line, font=font_step_body, fill=(255, 255, 255, a_m))
                ly += 31

            # AI Chef Tip sub-box
            tip_anim = _ease_out_cubic(max(0.0, min(1.0, (local_t - 1.2) / 0.7)))
            if tip_anim > 0.02:
                a_t = int(245 * tip_anim)
                tip_y0 = card_bot - 64
                _draw_rounded_pill(
                    d,
                    (48, tip_y0, WIDTH - 48, card_bot - 14),
                    fill=(brand[0], brand[1], brand[2], int(175 * tip_anim)),
                    radius=12,
                    outline=(255, 255, 255, int(45 * tip_anim)),
                )
                ty = tip_y0 + 7
                for tline in tip_wrapped[step_idx]:
                    d.text((64, ty), tline, font=font_small, fill=(240, 253, 250, a_t))
                    ty += 19

            return Image.alpha_composite(frame, ov)

        else:
            # SCENE 6: Nutrition Highlights & Serving Finale (54 - 64s)
            frame = _ken_burns(src_img, prog, "outro").convert("RGBA")
            frame = Image.alpha_composite(frame, grad_outro)
            ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
            _draw_particles(ov, global_t, accent, idx + 99)
            d = ImageDraw.Draw(ov, "RGBA")

            reveal = _ease_out_cubic(min(1.0, local_t / 1.0))
            a_m = int(255 * reveal)
            y_off = int((1.0 - reveal) * 20)

            # Centered "READY TO SERVE" badge
            badge_text = "READY TO SERVE  •  ENJOY FRESH"
            bw = int(d.textlength(badge_text, font=font_small)) + 40
            bx0 = (WIDTH - bw) // 2
            _draw_rounded_pill(d, (bx0, 82 + y_off, bx0 + bw, 114 + y_off), fill=(accent[0], accent[1], accent[2], a_m), radius=16)
            d.text((bx0 + 20, 88 + y_off), badge_text, font=font_small, fill=(15, 23, 42, a_m))

            # Centered Dish Name
            ty = 132 + y_off
            for line in title_lines:
                lw = int(d.textlength(line, font=font_title))
                lx = (WIDTH - lw) // 2
                d.text((lx + 2, ty + 2), line, font=font_title, fill=(0, 0, 0, int(a_m * 0.55)))
                d.text((lx, ty), line, font=font_title, fill=(255, 255, 255, a_m))
                ty += 44

            # Nutrition highlight pills row
            pill_anim = _ease_out_cubic(max(0.0, min(1.0, (local_t - 0.8) / 0.9)))
            if pill_anim > 0.02:
                a_p = int(245 * pill_anim)
                pill_widths = [int(d.textlength(h, font=font_body_bold)) + 34 for h in highlights]
                total_w = sum(pill_widths) + 14 * (len(highlights) - 1)
                px = (WIDTH - total_w) // 2
                py = ty + 22
                for h_text, pw in zip(highlights, pill_widths):
                    _draw_rounded_pill(
                        d,
                        (px, py, px + pw, py + 40),
                        fill=(15, 118, 110, int(225 * pill_anim)),
                        radius=20,
                        outline=(255, 255, 255, int(100 * pill_anim)),
                    )
                    d.text((px + 17, py + 9), h_text, font=font_body_bold, fill=(255, 255, 255, a_p))
                    px += pw + 14

            # NutriPortal Outro Footer Card
            out_anim = _ease_out_cubic(max(0.0, min(1.0, (local_t - 1.6) / 0.9)))
            if out_anim > 0.02:
                a_o = int(240 * out_anim)
                footer_w = 460
                fx0 = (WIDTH - footer_w) // 2
                fy0 = 352
                _draw_rounded_pill(
                    d,
                    (fx0, fy0, fx0 + footer_w, fy0 + 64),
                    fill=(10, 26, 25, int(205 * out_anim)),
                    radius=18,
                    outline=(accent[0], accent[1], accent[2], int(120 * out_anim)),
                )
                brand_txt = "NutriPortal  •  Community Health & Balanced Diet"
                sub_txt = "Eat Colorful  •  Stay Hydrated  •  Live Well"
                d.text(((WIDTH - int(d.textlength(brand_txt, font=font_body_bold))) // 2, fy0 + 11), brand_txt, font=font_body_bold, fill=(255, 255, 255, a_o))
                d.text(((WIDTH - int(d.textlength(sub_txt, font=font_small))) // 2, fy0 + 36), sub_txt, font=font_small, fill=(accent[0], accent[1], accent[2], a_o))

            return Image.alpha_composite(frame, ov)

    # Scene schedule: (scene_id, start_s, end_s)
    schedule = [
        (0, 0.0, 10.0),
        (1, 10.0, 24.0),
        (2, 24.0, 34.0),
        (3, 34.0, 44.0),
        (4, 44.0, 54.0),
        (5, 54.0, TOTAL_DURATION),
    ]
    xfade = 0.6

    with tempfile.TemporaryDirectory() as tmpdir:
        wav_path = Path(tmpdir) / "audio.wav"
        _synthesize_audio(wav_path, category, idx)

        ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
        cmd = [
            ffmpeg_exe,
            "-y",
            "-loglevel",
            "error",
            "-f",
            "rawvideo",
            "-vcodec",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{WIDTH}x{HEIGHT}",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-i",
            str(wav_path),
            "-c:v",
            "libx264",
            "-preset",
            "fast",
            "-crf",
            "24",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "128k",
            "-movflags",
            "+faststart",
            "-shortest",
            str(out_path),
        ]

        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        assert proc.stdin is not None

        try:
            for f_idx in range(TOTAL_FRAMES):
                t = f_idx / FPS

                # Determine active scene
                cur_idx = len(schedule) - 1
                for s_i, (_, s0, s1) in enumerate(schedule):
                    if s0 <= t < s1:
                        cur_idx = s_i
                        break

                sc_id, s0, s1 = schedule[cur_idx]
                img_a = render_scene(sc_id, t - s0, s1 - s0, t)

                # Smooth crossfade into next scene during last `xfade` seconds
                if cur_idx + 1 < len(schedule) and (s1 - t) < xfade:
                    next_id, ns0, ns1 = schedule[cur_idx + 1]
                    alpha = 1.0 - (s1 - t) / xfade
                    img_b = render_scene(next_id, 0.0, ns1 - ns0, t)
                    img_a = Image.blend(img_a, img_b, alpha)

                # Draw global bottom timeline progress bar + timer on top
                img_a = _draw_progress_bar(img_a, t, accent, brand, font_xs)

                # Global fade-in (0.5s) and fade-out (0.8s)
                rgb = img_a.convert("RGB")
                if t < 0.5:
                    rgb = ImageEnhance.Brightness(rgb).enhance(t / 0.5)
                elif TOTAL_DURATION - t < 0.8:
                    rgb = ImageEnhance.Brightness(rgb).enhance(max(0.0, (TOTAL_DURATION - t) / 0.8))

                proc.stdin.write(rgb.tobytes())
        finally:
            proc.stdin.close()

        stderr_bytes = proc.stderr.read() if proc.stderr else b""
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"ffmpeg failed for {recipe_name}: {stderr_bytes.decode(errors='ignore')}")

    elapsed = time.perf_counter() - t0
    size_bytes = out_path.stat().st_size
    return video_rel, elapsed, size_bytes


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate 64-second AI recipe videos for all NutriPortal recipes.")
    parser.add_argument("--workers", type=int, default=4, help="Parallel render workers")
    parser.add_argument("--only", type=str, default="", help="Optional substring filter to render specific recipe(s)")
    parser.add_argument("--missing-only", action="store_true", help="Only render videos that do not yet exist")
    args = parser.parse_args()

    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    tasks = [
        (i, r)
        for i, r in enumerate(RECIPES_SEED)
        if (not args.only or args.only.lower() in r["recipe_name"].lower())
        and (not args.missing_only or not (STATIC_DIR / r["video"]).exists())
    ]
    print(f"Rendering {len(tasks)} AI recipe videos ({TOTAL_DURATION:.0f}s each, {WIDTH}x{HEIGHT} @ {FPS}fps)...")
    t_start = time.perf_counter()

    if args.workers <= 1 or len(tasks) == 1:
        for task in tasks:
            rel, elapsed, size_b = render_recipe_video(task)
            print(f"  [OK] {rel} ({size_b / (1024 * 1024):.2f} MB) in {elapsed:.1f}s", flush=True)
    else:
        with concurrent.futures.ProcessPoolExecutor(max_workers=args.workers) as pool:
            for rel, elapsed, size_b in pool.map(render_recipe_video, tasks):
                print(f"  [OK] {rel} ({size_b / (1024 * 1024):.2f} MB) in {elapsed:.1f}s", flush=True)

    print(f"All {len(tasks)} videos generated in {time.perf_counter() - t_start:.1f}s.")


if __name__ == "__main__":
    main()
