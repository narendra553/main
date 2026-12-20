document.addEventListener("DOMContentLoaded", () => {
  // Confirmation dialog for destructive POST forms
  document.querySelectorAll("form[data-confirm]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const msg = form.getAttribute("data-confirm") || "Are you sure you want to proceed?";
      if (!window.confirm(msg)) {
        event.preventDefault();
      }
    });
  });

  // Recipe Detail Modal handler (with 1+ min AI Cooking Video player)
  const recipeModalEl = document.getElementById("recipeDetailModal");
  if (recipeModalEl && typeof window.bootstrap !== "undefined") {
    const modalInstance = new window.bootstrap.Modal(recipeModalEl);
    const titleEl = document.getElementById("recipeModalTitle");
    const catEl = document.getElementById("recipeModalCategory");
    const imgEl = document.getElementById("recipeModalImage");
    const videoEl = document.getElementById("recipeModalVideo");
    const toggleWrap = document.getElementById("recipeMediaToggle");
    const btnShowVideo = document.getElementById("btnShowRecipeVideo");
    const btnShowPhoto = document.getElementById("btnShowRecipePhoto");
    const btnOpenVideoTab = document.getElementById("btnOpenVideoTab");
    const ingEl = document.getElementById("recipeModalIngredients");
    const stepsEl = document.getElementById("recipeModalSteps");

    const playVideo = () => {
      if (!videoEl || !videoEl.getAttribute("src")) return;
      videoEl.defaultMuted = false;
      videoEl.muted = false;
      videoEl.volume = 1.0;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          if (err && err.name === "NotAllowedError") {
            videoEl.muted = true;
            videoEl.play().catch(() => {});
          } else {
            videoEl.addEventListener(
              "canplay",
              () => {
                videoEl.muted = false;
                videoEl.volume = 1.0;
                videoEl.play().catch(() => {});
              },
              { once: true }
            );
          }
        });
      }
    };

    const switchMediaMode = (mode, autoPlay = false) => {
      if (!videoEl || !imgEl) return;
      if (mode === "video" && videoEl.getAttribute("src")) {
        imgEl.classList.add("d-none");
        if (catEl) catEl.classList.add("d-none");
        videoEl.classList.remove("d-none");
        if (btnShowVideo && btnShowPhoto) {
          btnShowVideo.className = "btn btn-brand";
          btnShowPhoto.className = "btn btn-outline-brand";
        }
        if (autoPlay) {
          playVideo();
        } else {
          videoEl.muted = false;
          videoEl.volume = 1.0;
        }
      } else {
        videoEl.pause();
        videoEl.classList.add("d-none");
        imgEl.classList.remove("d-none");
        if (catEl) catEl.classList.remove("d-none");
        if (btnShowVideo && btnShowPhoto) {
          btnShowVideo.className = "btn btn-outline-brand";
          btnShowPhoto.className = "btn btn-brand";
        }
      }
    };

    if (btnShowVideo) {
      btnShowVideo.addEventListener("click", () => switchMediaMode("video", true));
    }
    if (btnShowPhoto) {
      btnShowPhoto.addEventListener("click", () => switchMediaMode("photo", false));
    }

    recipeModalEl.addEventListener("hidden.bs.modal", () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    });

    // Use event delegation so dynamically rendered recipe cards (e.g. BMI recommendations) also open the modal
    document.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-recipe-trigger]");
      if (!btn) return;
      const recipeName = btn.getAttribute("data-recipe-name") || "";
      const recipeImg = btn.getAttribute("data-recipe-image") || "";
      const recipeVideo = btn.getAttribute("data-recipe-video") || "";
      const autoPlay = btn.getAttribute("data-autoplay-video") === "true";

      if (titleEl) titleEl.textContent = recipeName;
      if (catEl) catEl.textContent = btn.getAttribute("data-recipe-category") || "";
      if (imgEl) {
        imgEl.src = recipeImg;
        imgEl.alt = recipeName || "Recipe";
      }

      if (ingEl) {
        const rawIng = btn.getAttribute("data-recipe-ingredients") || "";
        ingEl.innerHTML = "";
        rawIng.split(",").map((s) => s.trim()).filter(Boolean).forEach((item) => {
          const li = document.createElement("li");
          li.className = "list-group-item px-0 py-1 border-0 small";
          li.innerHTML = '<i class="bi bi-check2-circle text-brand me-2"></i>';
          li.appendChild(document.createTextNode(item));
          ingEl.appendChild(li);
        });
      }

      if (stepsEl) {
        stepsEl.textContent = btn.getAttribute("data-recipe-steps") || "";
      }

      // Open modal FIRST so the <video> element is visible when playback starts
      modalInstance.show();

      if (videoEl) {
        videoEl.pause();
        if (recipeVideo) {
          const bust = recipeVideo.includes("?") ? "&v=8" : "?v=8";
          const finalUrl = recipeVideo + bust;
          videoEl.src = finalUrl;
          videoEl.poster = recipeImg;
          videoEl.defaultMuted = false;
          videoEl.muted = false;
          videoEl.volume = 1.0;
          if (btnOpenVideoTab) btnOpenVideoTab.href = finalUrl;
          if (toggleWrap) toggleWrap.classList.remove("d-none");
          switchMediaMode("video", autoPlay);
        } else {
          videoEl.removeAttribute("src");
          if (btnOpenVideoTab) btnOpenVideoTab.href = "#";
          if (toggleWrap) toggleWrap.classList.add("d-none");
          switchMediaMode("photo", false);
        }
      }
    });
  }

  // Upgraded Interactive Body Mass Index (BMI) Health Studio
  const bmiForm = document.getElementById("quickBmiForm");
  if (bmiForm) {
    const unitMetricBtn = document.getElementById("bmiUnitMetric");
    const unitImperialBtn = document.getElementById("bmiUnitImperial");
    const metricWWrap = document.getElementById("bmiMetricWeightWrap");
    const impWWrap = document.getElementById("bmiImperialWeightWrap");
    const metricHWrap = document.getElementById("bmiMetricHeightWrap");
    const impHWrap = document.getElementById("bmiImperialHeightWrap");

    const weightKgInput = document.getElementById("bmiWeight");
    const weightKgSlider = document.getElementById("bmiWeightSlider");
    const weightLbInput = document.getElementById("bmiWeightLb");
    const weightLbSlider = document.getElementById("bmiWeightLbSlider");
    const heightCmInput = document.getElementById("bmiHeight");
    const heightCmSlider = document.getElementById("bmiHeightSlider");
    const heightFtInput = document.getElementById("bmiHeightFt");
    const heightInInput = document.getElementById("bmiHeightIn");

    const ageInput = document.getElementById("bmiAge");
    const genderSelect = document.getElementById("bmiGender");
    const activitySelect = document.getElementById("bmiActivity");

    const bmiValueEl = document.getElementById("bmiValue");
    const bmiBadgeEl = document.getElementById("bmiCategoryBadge");
    const bmiTipEl = document.getElementById("bmiAdvice");
    const bmiMarkerEl = document.getElementById("bmiScaleMarker");
    const gaugeNeedleEl = document.getElementById("bmiGaugeNeedle");
    const healthyRangeEl = document.getElementById("bmiHealthyRange");
    const calorieGoalEl = document.getElementById("bmiCalorieGoal");
    const waterGoalEl = document.getElementById("bmiWaterGoal");
    const weightDeltaEl = document.getElementById("bmiWeightDelta");
    const mealLinkEl = document.getElementById("bmiMealLink");

    const saveHistoryBtn = document.getElementById("bmiSaveHistoryBtn");
    const historySection = document.getElementById("bmiHistorySection");
    const historyList = document.getElementById("bmiHistoryList");
    const clearHistoryBtn = document.getElementById("bmiClearHistoryBtn");

    // Live BMI-based Food Recommendations elements
    const recipesJsonEl = document.getElementById("bmiRecipesJson");
    const foodGridEl = document.getElementById("bmiRecommendedFoodsGrid");
    const foodHeadingEl = document.getElementById("bmiFoodHeading");
    const foodSubtextEl = document.getElementById("bmiFoodSubtext");
    const foodBadgeEl = document.getElementById("bmiFoodBadge");
    const foodTabsEl = document.getElementById("bmiFoodMealTabs");

    let allBmiRecipes = [];
    if (recipesJsonEl) {
      try {
        allBmiRecipes = JSON.parse(recipesJsonEl.textContent || "[]");
      } catch (_) {
        allBmiRecipes = [];
      }
    }

    let unitMode = "metric";
    let lastResult = null;
    let currentGoalKey = "normal";
    let selectedFoodMeal = "all";
    const HISTORY_KEY = "nutriportal_bmi_history_v1";

    const BMI_FOOD_META = {
      underweight: {
        badge: "Healthy Weight-Gain Plan",
        badgeCls: "badge bg-info-subtle text-info rounded-pill px-3 py-1 mb-1",
        heading: "Recommended Foods for Underweight BMI",
        subtext: "Calorie-dense, nutrient-rich meals packed with healthy fats, complex carbs, and plant/dairy proteins.",
      },
      normal: {
        badge: "Balanced Maintenance Plan",
        badgeCls: "badge bg-success-subtle text-success rounded-pill px-3 py-1 mb-1",
        heading: "Recommended Foods for Normal Weight",
        subtext: "Wholesome 50/25/25 balanced dishes across all meal slots to sustain energy and wellness.",
      },
      overweight: {
        badge: "High-Fiber & Lean Protein Plan",
        badgeCls: "badge bg-warning-subtle text-dark rounded-pill px-3 py-1 mb-1",
        heading: "Recommended Foods for Overweight BMI",
        subtext: "Filling, fiber-rich, lower-calorie dishes that keep you satisfied while supporting steady fat loss.",
      },
      obese: {
        badge: "Light & Anti-Inflammatory Plan",
        badgeCls: "badge bg-danger-subtle text-danger rounded-pill px-3 py-1 mb-1",
        heading: "Recommended Foods for Healthy Weight Reduction",
        subtext: "Oil-free, steamed, high-protein, and veggie-forward dishes designed for gentle, sustainable nutrition.",
      },
    };

    const renderBmiFoods = () => {
      if (!foodGridEl || !allBmiRecipes.length) return;
      const meta = BMI_FOOD_META[currentGoalKey] || BMI_FOOD_META.normal;
      if (foodBadgeEl) {
        foodBadgeEl.className = meta.badgeCls;
        foodBadgeEl.innerHTML = `<i class="bi bi-egg-fried me-1"></i>${meta.badge}`;
      }
      if (foodHeadingEl) foodHeadingEl.textContent = meta.heading;
      if (foodSubtextEl) foodSubtextEl.textContent = meta.subtext;

      let matched = allBmiRecipes.filter((r) => Array.isArray(r.goals) && r.goals.includes(currentGoalKey));
      if (selectedFoodMeal !== "all") {
        matched = matched.filter((r) => r.category === selectedFoodMeal);
      } else {
        // Ensure balanced representation across Breakfast, Lunch, Snacks, Dinner (up to 8 cards)
        const order = ["Breakfast", "Lunch", "Evening Snacks", "Dinner"];
        const balanced = [];
        order.forEach((cat) => {
          balanced.push(...matched.filter((r) => r.category === cat).slice(0, 2));
        });
        matched = balanced.length ? balanced : matched.slice(0, 8);
      }

      foodGridEl.innerHTML = "";
      if (!matched.length) {
        foodGridEl.innerHTML = '<div class="col-12"><div class="alert alert-light border small mb-0">No dishes in this meal filter. Try selecting "All Meals".</div></div>';
        return;
      }

      matched.forEach((dish) => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-lg-3";

        const card = document.createElement("div");
        card.className = "card h-100 portal-card";

        const imgWrap = document.createElement("div");
        imgWrap.className = "food-img-wrap";
        imgWrap.style.height = "155px";

        const img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        imgWrap.appendChild(img);

        const catBadge = document.createElement("span");
        catBadge.className = "food-category-badge";
        catBadge.textContent = dish.category;
        imgWrap.appendChild(catBadge);

        if (dish.video) {
          const vidBadge = document.createElement("span");
          vidBadge.className = "video-duration-badge";
          vidBadge.innerHTML = '<i class="bi bi-play-circle-fill me-1"></i>1:04';
          imgWrap.appendChild(vidBadge);
        }

        const body = document.createElement("div");
        body.className = "card-body d-flex flex-column p-3";

        const metaRow = document.createElement("div");
        metaRow.className = "d-flex justify-content-between align-items-center gap-1 mb-1";
        const tagSpan = document.createElement("span");
        tagSpan.className = "badge bg-brand-soft text-brand rounded-pill";
        tagSpan.style.fontSize = "0.68rem";
        tagSpan.textContent = dish.tag;
        const kcalSpan = document.createElement("span");
        kcalSpan.className = "text-muted fw-semibold";
        kcalSpan.style.fontSize = "0.7rem";
        kcalSpan.textContent = dish.kcal;
        metaRow.appendChild(tagSpan);
        metaRow.appendChild(kcalSpan);

        const title = document.createElement("h6");
        title.className = "fw-bold mb-2 small";
        title.textContent = dish.name;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-brand w-100 rounded-pill mt-auto";
        btn.setAttribute("data-recipe-trigger", "");
        btn.setAttribute("data-autoplay-video", "true");
        btn.setAttribute("data-recipe-name", dish.name);
        btn.setAttribute("data-recipe-category", dish.category);
        btn.setAttribute("data-recipe-image", dish.image);
        btn.setAttribute("data-recipe-video", dish.video || "");
        btn.setAttribute("data-recipe-ingredients", dish.ingredients);
        btn.setAttribute("data-recipe-steps", dish.steps);
        btn.innerHTML = '<i class="bi bi-play-circle me-1"></i>Watch AI Video';

        body.appendChild(metaRow);
        body.appendChild(title);
        body.appendChild(btn);

        card.appendChild(imgWrap);
        card.appendChild(body);
        col.appendChild(card);
        foodGridEl.appendChild(col);
      });
    };

    if (foodTabsEl) {
      foodTabsEl.querySelectorAll("[data-bmi-meal]").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          selectedFoodMeal = tabBtn.getAttribute("data-bmi-meal") || "all";
          foodTabsEl.querySelectorAll("[data-bmi-meal]").forEach((b) => {
            b.classList.toggle("active", b === tabBtn);
          });
          renderBmiFoods();
        });
      });
    }

    const getMetricValues = () => {
      if (unitMode === "metric") {
        return {
          weightKg: parseFloat(weightKgInput?.value || "0"),
          heightCm: parseFloat(heightCmInput?.value || "0"),
        };
      }
      const lb = parseFloat(weightLbInput?.value || "0");
      const ft = parseFloat(heightFtInput?.value || "0");
      const inches = parseFloat(heightInInput?.value || "0");
      return {
        weightKg: lb * 0.45359237,
        heightCm: (ft * 12 + inches) * 2.54,
      };
    };

    const computeAndRenderBmi = () => {
      const { weightKg, heightCm } = getMetricValues();
      if (!weightKg || !heightCm || weightKg <= 0 || heightCm <= 0) {
        if (bmiValueEl) bmiValueEl.textContent = "--";
        if (bmiBadgeEl) {
          bmiBadgeEl.className = "badge bg-danger rounded-pill px-3 py-1 mt-1";
          bmiBadgeEl.textContent = "Invalid input";
        }
        if (bmiTipEl) bmiTipEl.textContent = "Please enter valid positive weight and height values.";
        return;
      }

      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);
      const rounded = bmi.toFixed(1);

      let category = "Normal Weight";
      let goalKey = "normal";
      let badgeClass = "badge bg-success rounded-pill px-3 py-1 mt-1";
      let advice = "Great balance! Keep filling half your plate with colorful vegetables, whole grains, and 150 minutes of weekly activity.";
      let recipeQuery = "/recipes";

      if (bmi < 18.5) {
        category = "Underweight";
        goalKey = "underweight";
        badgeClass = "badge bg-info text-dark rounded-pill px-3 py-1 mt-1";
        advice = "Focus on nutrient-dense proteins, healthy fats (avocado, walnuts, seeds), and wholesome calorie-rich meals like Ragi Pancakes & Rajma Chawal.";
        recipeQuery = "/recipes?category=Breakfast";
      } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
        goalKey = "overweight";
        badgeClass = "badge bg-warning text-dark rounded-pill px-3 py-1 mt-1";
        advice = "Prioritize high-fiber veggies, lean proteins (Paneer Tikka, Sprout Chaat, Lentil Soup), mindful portions, and 30 minutes of brisk walking daily.";
        recipeQuery = "/recipes?category=Dinner";
      } else if (bmi >= 30) {
        category = "Obese";
        goalKey = "obese";
        badgeClass = "badge bg-danger rounded-pill px-3 py-1 mt-1";
        advice = "Focus on whole minimally processed foods, cut added sugars, add gentle daily movement, and partner with a healthcare professional for personalized guidance.";
        recipeQuery = "/recipes?category=Dinner";
      }

      currentGoalKey = goalKey;

      // Linear scale marker (12..38 -> 0..100%)
      const clamped = Math.max(12, Math.min(38, bmi));
      const pct = ((clamped - 12) / (38 - 12)) * 100;
      if (bmiMarkerEl) bmiMarkerEl.style.left = `${pct.toFixed(1)}%`;

      // Animated SVG needle (-84 deg to +84 deg around center 130, 132)
      if (gaugeNeedleEl) {
        const angle = -84 + (pct / 100) * 168;
        gaugeNeedleEl.setAttribute("transform", `rotate(${angle.toFixed(1)} 130 132)`);
      }

      // Healthy weight range (BMI 18.5 to 24.9)
      const minKg = 18.5 * heightM * heightM;
      const maxKg = 24.9 * heightM * heightM;
      if (healthyRangeEl) {
        if (unitMode === "metric") {
          healthyRangeEl.textContent = `${minKg.toFixed(1)}–${maxKg.toFixed(1)} kg`;
        } else {
          healthyRangeEl.textContent = `${(minKg * 2.20462).toFixed(0)}–${(maxKg * 2.20462).toFixed(0)} lb`;
        }
      }

      // Weight delta messaging
      if (weightDeltaEl) {
        if (weightKg < minKg) {
          const diff = minKg - weightKg;
          const label = unitMode === "metric" ? `${diff.toFixed(1)} kg` : `${(diff * 2.20462).toFixed(1)} lb`;
          weightDeltaEl.textContent = `Target: +${label} to reach the healthy BMI range.`;
        } else if (weightKg > maxKg) {
          const diff = weightKg - maxKg;
          const label = unitMode === "metric" ? `${diff.toFixed(1)} kg` : `${(diff * 2.20462).toFixed(1)} lb`;
          weightDeltaEl.textContent = `Target: -${label} to reach the healthy BMI range.`;
        } else {
          weightDeltaEl.textContent = "You are right inside your healthy weight zone!";
        }
      }

      // Mifflin-St Jeor Daily Calorie Estimate (TDEE)
      const age = Math.max(10, Math.min(100, parseFloat(ageInput?.value || "24") || 24));
      const sex = genderSelect?.value || "male";
      const activity = parseFloat(activitySelect?.value || "1.375") || 1.375;
      const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
      const tdee = Math.max(1200, Math.round(bmr * activity));
      if (calorieGoalEl) calorieGoalEl.textContent = `${tdee.toLocaleString()} kcal`;

      // Daily Hydration Goal (~33 ml per kg)
      const waterL = Math.max(1.5, Math.min(4.5, weightKg * 0.033));
      if (waterGoalEl) waterGoalEl.textContent = `${waterL.toFixed(1)} L / day`;

      if (bmiValueEl) bmiValueEl.textContent = rounded;
      if (bmiBadgeEl) {
        bmiBadgeEl.className = badgeClass;
        bmiBadgeEl.textContent = category;
      }
      if (bmiTipEl) bmiTipEl.textContent = advice;
      if (mealLinkEl) mealLinkEl.href = recipeQuery;

      lastResult = {
        date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        bmi: rounded,
        category,
        weightLabel: unitMode === "metric" ? `${weightKg.toFixed(1)} kg` : `${(weightKg * 2.20462).toFixed(0)} lb`,
      };

      renderBmiFoods();
    };

    const setUnitMode = (nextMode) => {
      if (nextMode === unitMode) return;
      const { weightKg, heightCm } = getMetricValues();
      unitMode = nextMode;
      const isMetric = unitMode === "metric";

      if (unitMetricBtn && unitImperialBtn) {
        unitMetricBtn.className = isMetric ? "btn btn-brand" : "btn btn-outline-brand";
        unitImperialBtn.className = isMetric ? "btn btn-outline-brand" : "btn btn-brand";
      }
      if (metricWWrap) metricWWrap.classList.toggle("d-none", !isMetric);
      if (impWWrap) impWWrap.classList.toggle("d-none", isMetric);
      if (metricHWrap) metricHWrap.classList.toggle("d-none", !isMetric);
      if (impHWrap) impHWrap.classList.toggle("d-none", isMetric);

      if (isMetric) {
        if (weightKgInput) weightKgInput.value = weightKg.toFixed(1);
        if (weightKgSlider) weightKgSlider.value = String(Math.round(weightKg * 2) / 2);
        if (heightCmInput) heightCmInput.value = heightCm.toFixed(1);
        if (heightCmSlider) heightCmSlider.value = String(Math.round(heightCm * 2) / 2);
      } else {
        const lb = Math.round(weightKg * 2.20462);
        const totalIn = heightCm / 2.54;
        const ft = Math.floor(totalIn / 12);
        const remIn = Math.round((totalIn - ft * 12) * 2) / 2;
        if (weightLbInput) weightLbInput.value = String(lb);
        if (weightLbSlider) weightLbSlider.value = String(lb);
        if (heightFtInput) heightFtInput.value = String(ft);
        if (heightInInput) heightInInput.value = String(remIn);
      }
      computeAndRenderBmi();
    };

    if (unitMetricBtn) unitMetricBtn.addEventListener("click", () => setUnitMode("metric"));
    if (unitImperialBtn) unitImperialBtn.addEventListener("click", () => setUnitMode("imperial"));

    // Bidirectional slider <-> input bindings
    const bindPair = (slider, numInput) => {
      if (!slider || !numInput) return;
      slider.addEventListener("input", () => {
        numInput.value = slider.value;
        computeAndRenderBmi();
      });
      numInput.addEventListener("input", () => {
        slider.value = numInput.value;
        computeAndRenderBmi();
      });
    };
    bindPair(weightKgSlider, weightKgInput);
    bindPair(weightLbSlider, weightLbInput);
    bindPair(heightCmSlider, heightCmInput);

    [heightFtInput, heightInInput, ageInput, genderSelect, activitySelect].forEach((el) => {
      if (el) el.addEventListener("input", computeAndRenderBmi);
      if (el) el.addEventListener("change", computeAndRenderBmi);
    });

    bmiForm.addEventListener("submit", (event) => {
      event.preventDefault();
      computeAndRenderBmi();
    });

    // Local BMI Check-In History
    const renderHistory = () => {
      if (!historySection || !historyList) return;
      let items = [];
      try {
        items = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      } catch (_) {
        items = [];
      }
      if (!items.length) {
        historySection.classList.add("d-none");
        return;
      }
      historySection.classList.remove("d-none");
      historyList.innerHTML = "";
      items.slice(0, 6).forEach((entry) => {
        const chip = document.createElement("div");
        chip.className = "bmi-history-chip";
        const badgeCol =
          entry.category === "Normal Weight"
            ? "bg-success"
            : entry.category === "Underweight"
            ? "bg-info text-dark"
            : entry.category === "Overweight"
            ? "bg-warning text-dark"
            : "bg-danger";
        chip.innerHTML = `<span class="text-muted">${entry.date}</span><strong>${entry.bmi}</strong><span class="badge ${badgeCol} rounded-pill">${entry.category}</span><span class="text-muted">${entry.weightLabel}</span>`;
        historyList.appendChild(chip);
      });
    };

    if (saveHistoryBtn) {
      saveHistoryBtn.addEventListener("click", () => {
        computeAndRenderBmi();
        if (!lastResult) return;
        let items = [];
        try {
          items = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        } catch (_) {
          items = [];
        }
        items.unshift(lastResult);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 6)));
        renderHistory();
        saveHistoryBtn.innerHTML = '<i class="bi bi-check2-circle me-1"></i>Saved!';
        setTimeout(() => {
          saveHistoryBtn.innerHTML = '<i class="bi bi-bookmark-plus me-1"></i>Save Check-In';
        }, 1500);
      });
    }

    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener("click", () => {
        localStorage.removeItem(HISTORY_KEY);
        renderHistory();
      });
    }

    // Initial render
    computeAndRenderBmi();
    renderHistory();
  }

  // Home Page: Smart Meal Picker (auto-selects current meal slot by time of day)
  const mealTabsWrap = document.getElementById("homeMealTabs");
  if (mealTabsWrap) {
    const tabBtns = Array.from(mealTabsWrap.querySelectorAll("[data-meal-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-meal-panel]"));
    const subtitleEl = document.getElementById("smartMealSubtitle");

    const activateMealTab = (slotName, autoNote = "") => {
      tabBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-meal-tab") === slotName));
      panels.forEach((p) => p.classList.toggle("d-none", p.getAttribute("data-meal-panel") !== slotName));
      if (subtitleEl && autoNote) subtitleEl.textContent = autoNote;
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const slot = btn.getAttribute("data-meal-tab");
        if (slot) activateMealTab(slot, `Showing balanced ${slot} ideas with 1-minute AI cooking videos.`);
      });
    });

    // Highlight best slot for current local hour
    const hour = new Date().getHours();
    let defaultSlot = "Breakfast";
    let greeting = "Good morning! Start strong with these balanced Breakfast ideas.";
    if (hour >= 11 && hour < 15) {
      defaultSlot = "Lunch";
      greeting = "Midday fuel! Explore these balanced Lunch plates & bowls.";
    } else if (hour >= 15 && hour < 19) {
      defaultSlot = "Evening Snacks";
      greeting = "Afternoon recharge! Try these crunchy, nutrient-rich Evening Snacks.";
    } else if (hour >= 19 || hour < 5) {
      defaultSlot = "Dinner";
      greeting = "Good evening! Wind down with light, comforting Dinner recipes.";
    }
    activateMealTab(defaultSlot, greeting);
  }

  // Home Page: "Surprise Dish" random AI video launcher
  const surpriseBtn = document.getElementById("homeSurpriseBtn");
  if (surpriseBtn) {
    surpriseBtn.addEventListener("click", () => {
      const triggers = Array.from(document.querySelectorAll(".home-meal-panel [data-recipe-trigger]"));
      if (!triggers.length) return;
      const pick = triggers[Math.floor(Math.random() * triggers.length)];
      pick.click();
    });
  }

  // Home Page: Interactive 8-Glass Hydration Tracker (persisted daily in localStorage)
  const hydrationWrap = document.getElementById("hydrationGlasses");
  if (hydrationWrap) {
    const todayKey = "nutriportal_water_" + new Date().toISOString().slice(0, 10);
    const glassBtns = Array.from(hydrationWrap.querySelectorAll("[data-glass-index]"));
    const statusText = document.getElementById("hydrationStatusText");
    const pctText = document.getElementById("hydrationPct");
    const barEl = document.getElementById("hydrationBar");
    const resetBtn = document.getElementById("hydrationResetBtn");

    let count = parseInt(localStorage.getItem(todayKey) || "0", 10);
    if (isNaN(count) || count < 0 || count > 8) count = 0;

    const renderHydration = () => {
      glassBtns.forEach((btn) => {
        const idx = parseInt(btn.getAttribute("data-glass-index") || "0", 10);
        btn.classList.toggle("filled", idx <= count);
      });
      const liters = (count * 0.25).toFixed(2).replace(/\.00$/, ".0");
      const pct = Math.round((count / 8) * 100);
      if (statusText) {
        statusText.textContent = count === 8
          ? "8 / 8 Glasses (2.0L) — Daily Goal Reached!"
          : `${count} / 8 Glasses (${liters}L)`;
      }
      if (pctText) pctText.textContent = `${pct}%`;
      if (barEl) {
        barEl.style.width = `${pct}%`;
        barEl.className = count === 8 ? "progress-bar bg-success" : "progress-bar bg-info";
      }
      localStorage.setItem(todayKey, String(count));
    };

    glassBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-glass-index") || "0", 10);
        count = idx === count ? idx - 1 : idx;
        renderHydration();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        count = 0;
        renderHydration();
      });
    }

    renderHydration();
  }

  // Login Page: Password Visibility Toggle, Demo Auto-Fill & Rotating Dish Showcase
  const togglePwBtn = document.getElementById("toggleLoginPassword");
  const loginPwInput = document.getElementById("loginPassword");
  if (togglePwBtn && loginPwInput) {
    togglePwBtn.addEventListener("click", () => {
      const showing = loginPwInput.type === "text";
      loginPwInput.type = showing ? "password" : "text";
      togglePwBtn.innerHTML = showing ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
    });
  }

  const fillDemoBtn = document.getElementById("fillDemoUserBtn");
  const loginEmailInput = document.getElementById("loginEmail");
  if (fillDemoBtn && loginEmailInput && loginPwInput) {
    fillDemoBtn.addEventListener("click", () => {
      loginEmailInput.value = "student@nutriportal.local";
      loginPwInput.value = "User@1234";
      fillDemoBtn.textContent = "Filled ✓";
      fillDemoBtn.classList.remove("btn-outline-brand");
      fillDemoBtn.classList.add("btn-brand");
      setTimeout(() => {
        fillDemoBtn.textContent = "Auto-Fill Demo";
        fillDemoBtn.classList.remove("btn-brand");
        fillDemoBtn.classList.add("btn-outline-brand");
      }, 1800);
    });
  }

  const loginShowcase = document.getElementById("loginDishShowcase");
  if (loginShowcase) {
    const slides = Array.from(loginShowcase.querySelectorAll(".auth-dish-slide"));
    const dots = Array.from(loginShowcase.querySelectorAll("[data-slide-to]"));
    let activeIdx = 0;

    const showSlide = (idx) => {
      activeIdx = idx % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === activeIdx));
      dots.forEach((d, i) => d.classList.toggle("active", i === activeIdx));
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = parseInt(dot.getAttribute("data-slide-to") || "0", 10);
        showSlide(target);
      });
    });

    if (slides.length > 1) {
      setInterval(() => showSlide(activeIdx + 1), 4500);
    }
  }

  // Profile Page: Password visibility toggles & live password strength meter
  document.querySelectorAll("[data-pw-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-pw-toggle");
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.innerHTML = showing ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
    });
  });

  const profileNewPw = document.getElementById("profileNewPw");
  const pwStrengthWrap = document.getElementById("pwStrengthWrap");
  const pwStrengthBar = document.getElementById("pwStrengthBar");
  const pwStrengthLabel = document.getElementById("pwStrengthLabel");
  if (profileNewPw && pwStrengthWrap && pwStrengthBar && pwStrengthLabel) {
    profileNewPw.addEventListener("input", () => {
      const val = profileNewPw.value || "";
      if (!val) {
        pwStrengthWrap.classList.add("d-none");
        return;
      }
      pwStrengthWrap.classList.remove("d-none");
      let score = 0;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
      if (/\d/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      const levels = [
        { pct: 25, cls: "bg-danger", text: "Weak" },
        { pct: 50, cls: "bg-warning", text: "Fair" },
        { pct: 75, cls: "bg-info", text: "Good" },
        { pct: 100, cls: "bg-success", text: "Strong" },
      ];
      const lvl = levels[Math.max(0, Math.min(3, score - 1))];
      pwStrengthBar.style.width = `${lvl.pct}%`;
      pwStrengthBar.className = `progress-bar ${lvl.cls}`;
      pwStrengthLabel.textContent = lvl.text;
    });
  }

  // Interactive Nutrition Plan Creator (Nutrition Studio page)
  const nutCreatorEl = document.getElementById("nutritionCreator");
  if (nutCreatorEl) {
    const goalBtns = Array.from(nutCreatorEl.querySelectorAll("[data-nut-goal]"));
    const calSlider = document.getElementById("nutCalorieSlider");
    const calDisplay = document.getElementById("nutCalorieDisplay");
    const summaryPill = document.getElementById("nutPlanSummaryPill");
    const titleEl = document.getElementById("nutBlueprintTitle");
    const descEl = document.getElementById("nutBlueprintDesc");
    const ratioLabelEl = document.getElementById("nutMacroRatioLabel");
    const barP = document.getElementById("nutBarProtein");
    const barC = document.getElementById("nutBarCarbs");
    const barF = document.getElementById("nutBarFats");
    const pGramsEl = document.getElementById("nutProteinGrams");
    const cGramsEl = document.getElementById("nutCarbsGrams");
    const fGramsEl = document.getElementById("nutFatsGrams");
    const fibGramsEl = document.getElementById("nutFiberGrams");
    const pPctEl = document.getElementById("nutProteinPct");
    const cPctEl = document.getElementById("nutCarbsPct");
    const fPctEl = document.getElementById("nutFatsPct");
    const waterEl = document.getElementById("nutWaterTarget");
    const microEl = document.getElementById("nutMicroChips");
    const mealsEl = document.getElementById("nutSuggestedMeals");
    const recipesJsonEl = document.getElementById("nutritionRecipesJson");

    let nutRecipes = [];
    if (recipesJsonEl) {
      try {
        nutRecipes = JSON.parse(recipesJsonEl.textContent || "[]");
      } catch (_) {
        nutRecipes = [];
      }
    }

    const NUT_GOALS = {
      balanced: {
        shortLabel: "Balanced Wellness",
        title: "Balanced Everyday Wellness Plan",
        desc: "Supports steady daily energy, healthy digestion, and long-term metabolic wellness using the 50/25/25 plate rule.",
        proteinPct: 25,
        carbsPct: 50,
        fatsPct: 25,
        waterL: 2.5,
        bmiKey: "normal",
        micros: ["Vitamin C", "Vitamin D", "Calcium", "Iron", "Omega-3", "Dietary Fiber"],
      },
      weight_loss: {
        shortLabel: "Healthy Weight Loss",
        title: "High-Fiber & Lean Protein Plan",
        desc: "Higher protein and fiber keep you satisfied on fewer calories while preserving lean muscle and avoiding energy crashes.",
        proteinPct: 32,
        carbsPct: 43,
        fatsPct: 25,
        waterL: 3.0,
        bmiKey: "overweight",
        micros: ["Soluble Fiber", "Potassium", "Magnesium", "Vitamin B-Complex", "Iron", "Green Antioxidants"],
      },
      muscle: {
        shortLabel: "Muscle & Strength",
        title: "Strength & Recovery Protein Blueprint",
        desc: "Prioritizes complete amino acids, calcium-rich millets, and complex carbs to fuel workouts and repair muscle tissue.",
        proteinPct: 35,
        carbsPct: 45,
        fatsPct: 20,
        waterL: 3.2,
        bmiKey: "underweight",
        micros: ["Complete Protein", "Calcium", "Zinc", "Magnesium", "Vitamin D", "B12 & Folate"],
      },
      energy: {
        shortLabel: "Energy & Stamina",
        title: "Sustained Complex-Carb Energy Plan",
        desc: "Slow-release whole grains, lentils, and iron-rich greens prevent midday fatigue and sustain active focus.",
        proteinPct: 22,
        carbsPct: 56,
        fatsPct: 22,
        waterL: 2.8,
        bmiKey: "normal",
        micros: ["Iron + Vitamin C", "B-Vitamins", "Electrolytes", "Complex Carbs", "Magnesium", "Omega-3"],
      },
      immunity: {
        shortLabel: "Immunity Boost",
        title: "Antioxidant & Gut-Immunity Blueprint",
        desc: "Loaded with phytonutrients, fermented foods, vitamin C, and healthy fats to fortify natural immune defenses.",
        proteinPct: 24,
        carbsPct: 48,
        fatsPct: 28,
        waterL: 2.7,
        bmiKey: "obese",
        micros: ["Vitamin C", "Vitamin A", "Zinc", "Probiotics", "Polyphenols", "Omega-3"],
      },
    };

    let activeGoal = "balanced";

    const renderNutritionPlan = () => {
      const cfg = NUT_GOALS[activeGoal] || NUT_GOALS.balanced;
      const kcal = parseInt(calSlider?.value || "2000", 10) || 2000;

      const proteinG = Math.round((kcal * (cfg.proteinPct / 100)) / 4);
      const carbsG = Math.round((kcal * (cfg.carbsPct / 100)) / 4);
      const fatsG = Math.round((kcal * (cfg.fatsPct / 100)) / 9);
      const fiberG = Math.round((kcal / 1000) * 14);

      if (calDisplay) calDisplay.textContent = `${kcal.toLocaleString()} kcal`;
      if (summaryPill) summaryPill.textContent = `${cfg.shortLabel} • ${kcal.toLocaleString()} kcal`;
      if (titleEl) titleEl.textContent = cfg.title;
      if (descEl) descEl.textContent = cfg.desc;
      if (ratioLabelEl) {
        ratioLabelEl.textContent = `${cfg.proteinPct}% Protein • ${cfg.carbsPct}% Carbs • ${cfg.fatsPct}% Fats`;
      }
      if (barP) barP.style.width = `${cfg.proteinPct}%`;
      if (barC) barC.style.width = `${cfg.carbsPct}%`;
      if (barF) barF.style.width = `${cfg.fatsPct}%`;
      if (pGramsEl) pGramsEl.textContent = `${proteinG} g`;
      if (cGramsEl) cGramsEl.textContent = `${carbsG} g`;
      if (fGramsEl) fGramsEl.textContent = `${fatsG} g`;
      if (fibGramsEl) fibGramsEl.textContent = `${fiberG} g`;
      if (pPctEl) pPctEl.textContent = `${cfg.proteinPct}% kcal`;
      if (cPctEl) cPctEl.textContent = `${cfg.carbsPct}% kcal`;
      if (fPctEl) fPctEl.textContent = `${cfg.fatsPct}% kcal`;
      if (waterEl) waterEl.textContent = `${cfg.waterL.toFixed(1)} L water`;

      if (microEl) {
        microEl.innerHTML = "";
        cfg.micros.forEach((m) => {
          const span = document.createElement("span");
          span.className = "source-chip bg-white border fw-semibold";
          span.innerHTML = `<i class="bi bi-check2 text-brand me-1"></i>`;
          span.appendChild(document.createTextNode(m));
          microEl.appendChild(span);
        });
      }

      if (mealsEl && nutRecipes.length) {
        mealsEl.innerHTML = "";
        const slots = ["Breakfast", "Lunch", "Evening Snacks", "Dinner"];
        const goalOffset = Object.keys(NUT_GOALS).indexOf(activeGoal);
        slots.forEach((slot) => {
          const slotPool = nutRecipes.filter((r) => r.category === slot);
          const preferred = slotPool.filter((r) => Array.isArray(r.goals) && r.goals.includes(cfg.bmiKey));
          const list = preferred.length ? preferred : slotPool;
          if (!list.length) return;
          const pick = list[goalOffset % list.length];

          const col = document.createElement("div");
          col.className = "col-sm-6";

          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "nut-mini-meal-btn";
          btn.setAttribute("data-recipe-trigger", "");
          btn.setAttribute("data-autoplay-video", "true");
          btn.setAttribute("data-recipe-name", pick.name);
          btn.setAttribute("data-recipe-category", pick.category);
          btn.setAttribute("data-recipe-image", pick.image);
          btn.setAttribute("data-recipe-video", pick.video || "");
          btn.setAttribute("data-recipe-ingredients", pick.ingredients);
          btn.setAttribute("data-recipe-steps", pick.steps);

          const img = document.createElement("img");
          img.src = pick.image;
          img.alt = pick.name;

          const textWrap = document.createElement("div");
          textWrap.className = "min-w-0 flex-grow-1";

          const slotTag = document.createElement("div");
          slotTag.className = "text-brand fw-bold";
          slotTag.style.fontSize = "0.68rem";
          slotTag.textContent = `${slot} • ${pick.kcal}`;

          const nameDiv = document.createElement("div");
          nameDiv.className = "fw-bold small text-dark text-truncate";
          nameDiv.textContent = pick.name;

          const subDiv = document.createElement("div");
          subDiv.className = "text-muted text-truncate";
          subDiv.style.fontSize = "0.7rem";
          subDiv.textContent = pick.tag;

          textWrap.appendChild(slotTag);
          textWrap.appendChild(nameDiv);
          textWrap.appendChild(subDiv);

          const playIcon = document.createElement("i");
          playIcon.className = "bi bi-play-circle-fill text-brand fs-5 flex-shrink-0";

          btn.appendChild(img);
          btn.appendChild(textWrap);
          btn.appendChild(playIcon);
          col.appendChild(btn);
          mealsEl.appendChild(col);
        });
      }
    };

    goalBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGoal = btn.getAttribute("data-nut-goal") || "balanced";
        goalBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderNutritionPlan();
      });
    });

    if (calSlider) {
      calSlider.addEventListener("input", renderNutritionPlan);
    }

    // Daily Nutrition Checklist (persisted daily in localStorage)
    const checkWrap = document.getElementById("nutChecklistWrap");
    if (checkWrap) {
      const checkKey = "nutriportal_nutcheck_" + new Date().toISOString().slice(0, 10);
      const boxes = Array.from(checkWrap.querySelectorAll("input[data-nut-check]"));
      const checkStatus = document.getElementById("nutCheckStatus");
      const checkPct = document.getElementById("nutCheckPct");
      const checkBar = document.getElementById("nutCheckBar");
      const checkReset = document.getElementById("nutCheckResetBtn");

      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(checkKey) || "{}");
      } catch (_) {
        saved = {};
      }
      boxes.forEach((box) => {
        const k = box.getAttribute("data-nut-check");
        if (k && saved[k]) box.checked = true;
      });

      const renderChecks = () => {
        const state = {};
        let done = 0;
        boxes.forEach((box) => {
          const k = box.getAttribute("data-nut-check");
          if (k) state[k] = box.checked;
          if (box.checked) done++;
        });
        const pct = Math.round((done / boxes.length) * 100);
        if (checkStatus) {
          checkStatus.textContent = done === boxes.length
            ? "All 5 nutrition habits achieved today!"
            : `${done} / ${boxes.length} habits completed today`;
        }
        if (checkPct) checkPct.textContent = `${pct}%`;
        if (checkBar) checkBar.style.width = `${pct}%`;
        localStorage.setItem(checkKey, JSON.stringify(state));
      };

      boxes.forEach((box) => box.addEventListener("change", renderChecks));
      if (checkReset) {
        checkReset.addEventListener("click", () => {
          boxes.forEach((b) => { b.checked = false; });
          renderChecks();
        });
      }
      renderChecks();
    }

    renderNutritionPlan();

    // Smart Nutrition Matcher: "What To Eat For..." & "Swap This -> For That"
    const matcherTabs = document.getElementById("nutMatcherTabs");
    const needChipsWrap = document.getElementById("nutNeedChips");
    const swapsGrid = document.getElementById("nutFoodSwapsGrid");

    if (matcherTabs) {
      const mBtns = Array.from(matcherTabs.querySelectorAll("[data-matcher-tab]"));
      const mPanels = Array.from(document.querySelectorAll("[data-matcher-panel]"));
      mBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-matcher-tab");
          mBtns.forEach((b) => b.classList.toggle("active", b === btn));
          mPanels.forEach((p) => p.classList.toggle("d-none", p.getAttribute("data-matcher-panel") !== target));
        });
      });
    }

    const findRecipeByName = (keyword) => {
      const kw = keyword.toLowerCase();
      return nutRecipes.find((r) => r.name.toLowerCase().includes(kw)) || nutRecipes[0] || null;
    };

    if (needChipsWrap) {
      const NEED_GUIDES = {
        energy: {
          badge: "Nutrition For Low Energy & Fatigue",
          title: "Iron, B-Vitamins & Slow-Release Complex Carbs",
          why: "Steady glucose from whole grains paired with plant iron and Vitamin C prevents afternoon slumps and restores oxygen transport.",
          nutrients: ["Iron", "Vitamin C", "Vitamin B12 & Folate", "Complex Carbs", "Magnesium"],
          foods: ["Rolled Oats", "Spinach & Lentils", "Poha with Peanuts", "Bananas", "Lemon Juice"],
          dishMatch: "Vegetable Poha",
        },
        immunity: {
          badge: "Nutrition For Weak Immunity",
          title: "Vitamin C, Zinc, Antioxidants & Fermented Foods",
          why: "Colorful produce and natural probiotics nourish gut immune cells while zinc and vitamin C support faster recovery.",
          nutrients: ["Vitamin C", "Zinc", "Vitamin A", "Probiotics", "Antioxidants"],
          foods: ["Sprouted Moong", "Citrus & Guava", "Turmeric & Ginger", "Bell Peppers", "Fresh Curd"],
          dishMatch: "Spinach & Lentil Soup",
        },
        digestion: {
          badge: "Nutrition For Better Digestion & Gut Health",
          title: "Prebiotic Fiber, Millets & Fermented Probiotics",
          why: "Gentle soluble fiber, warm cooked millets, and fermented batters feed beneficial gut bacteria and reduce bloating.",
          nutrients: ["Soluble Fiber", "Probiotics", "Hydration", "Potassium", "Digestive Enzymes"],
          foods: ["Millet Khichdi", "Steamed Idli", "Buttermilk / Curd", "Ginger & Cumin", "Moong Dal"],
          dishMatch: "Millet Khichdi",
        },
        muscle: {
          badge: "Nutrition For Muscle & Strength Recovery",
          title: "Complete Plant & Dairy Proteins + Leucine & Calcium",
          why: "Combining pulses with grains or paneer/tofu delivers all essential amino acids needed to repair and build lean muscle.",
          nutrients: ["Complete Protein", "Calcium", "Magnesium", "Zinc", "Complex Carbs"],
          foods: ["Paneer / Tofu", "Quinoa & Rajma", "Moong Dal Chilla", "Roasted Chickpeas", "Pumpkin Seeds"],
          dishMatch: "Quinoa & Rajma",
        },
        focus: {
          badge: "Nutrition For Brain Power & Focus",
          title: "Omega-3 Healthy Fats, Choline & Low-GI Energy",
          why: "Omega-3 fatty acids and antioxidants protect neurons and sustain sharp concentration without sugar crashes.",
          nutrients: ["Omega-3 Fats", "Vitamin E", "Folate", "Polyphenols", "Choline"],
          foods: ["Walnuts", "Avocado", "Chia & Flaxseeds", "Berries", "Baby Spinach"],
          dishMatch: "Avocado & Spinach",
        },
        skin: {
          badge: "Nutrition For Glowing Skin & Strong Hair",
          title: "Collagen-Boosting Vitamin C, Biotin & Healthy Fats",
          why: "Vitamin C supports natural collagen formation while vitamin E, omega-3s, and hydration keep skin supple and hair strong.",
          nutrients: ["Vitamin C", "Vitamin E", "Omega-3", "Biotin", "Zinc"],
          foods: ["Berries & Pomegranate", "Avocado", "Almonds & Walnuts", "Sweet Potato", "Carrots"],
          dishMatch: "Sweet Potato & Avocado",
        },
        bones: {
          badge: "Nutrition For Strong Bones & Joints",
          title: "Calcium-Rich Ragi, Vitamin D & Magnesium",
          why: "Finger millet (ragi) is one of the richest plant sources of calcium; paired with curd and sesame seeds it fortifies bone density.",
          nutrients: ["Calcium", "Vitamin D", "Magnesium", "Phosphorus", "Protein"],
          foods: ["Ragi (Finger Millet)", "Sesame / Tahini", "Low-Fat Curd", "Green Beans", "Almonds"],
          dishMatch: "Ragi Mudde",
        },
        sleep: {
          badge: "Nutrition For Calm & Better Sleep",
          title: "Magnesium, Tryptophan & Light Complex Carbs",
          why: "Light, warm evening meals rich in magnesium and tryptophan help your body produce calming melatonin naturally.",
          nutrients: ["Magnesium", "Tryptophan", "Vitamin B6", "Light Protein", "Complex Carbs"],
          foods: ["Oats", "Banana & Walnuts", "Warm Lentil Soup", "Pumpkin Seeds", "Chamomile / Warm Milk"],
          dishMatch: "Oats & Berry",
        },
      };

      const badgeEl = document.getElementById("nutNeedBadge");
      const needTitleEl = document.getElementById("nutNeedTitle");
      const needWhyEl = document.getElementById("nutNeedWhy");
      const needNutrientsEl = document.getElementById("nutNeedNutrients");
      const needFoodsEl = document.getElementById("nutNeedFoods");
      const needDishSlot = document.getElementById("nutNeedDishSlot");
      const chipBtns = Array.from(needChipsWrap.querySelectorAll("[data-need]"));

      const renderNeed = (needKey) => {
        const info = NEED_GUIDES[needKey] || NEED_GUIDES.energy;
        if (badgeEl) badgeEl.textContent = info.badge;
        if (needTitleEl) needTitleEl.textContent = info.title;
        if (needWhyEl) needWhyEl.textContent = info.why;

        if (needNutrientsEl) {
          needNutrientsEl.innerHTML = "";
          info.nutrients.forEach((n) => {
            const chip = document.createElement("span");
            chip.className = "badge bg-brand-soft text-brand rounded-pill px-2 py-1";
            chip.textContent = n;
            needNutrientsEl.appendChild(chip);
          });
        }
        if (needFoodsEl) {
          needFoodsEl.innerHTML = "";
          info.foods.forEach((f) => {
            const chip = document.createElement("span");
            chip.className = "source-chip bg-white border";
            chip.textContent = f;
            needFoodsEl.appendChild(chip);
          });
        }
        if (needDishSlot) {
          const dish = findRecipeByName(info.dishMatch);
          needDishSlot.innerHTML = "";
          if (dish) {
            const card = document.createElement("div");
            card.className = "card portal-card overflow-hidden border";

            const imgWrap = document.createElement("div");
            imgWrap.className = "food-img-wrap";
            imgWrap.style.height = "155px";
            const img = document.createElement("img");
            img.src = dish.image;
            img.alt = dish.name;
            imgWrap.appendChild(img);

            const catBadge = document.createElement("span");
            catBadge.className = "food-category-badge";
            catBadge.textContent = `${dish.category} • ${dish.kcal}`;
            imgWrap.appendChild(catBadge);

            const body = document.createElement("div");
            body.className = "card-body p-3";
            const kicker = document.createElement("div");
            kicker.className = "small text-brand fw-bold mb-1";
            kicker.textContent = "Recommended Dish";
            const h6 = document.createElement("h6");
            h6.className = "fw-bold mb-2";
            h6.textContent = dish.name;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn btn-sm btn-brand w-100 rounded-pill";
            btn.setAttribute("data-recipe-trigger", "");
            btn.setAttribute("data-autoplay-video", "true");
            btn.setAttribute("data-recipe-name", dish.name);
            btn.setAttribute("data-recipe-category", dish.category);
            btn.setAttribute("data-recipe-image", dish.image);
            btn.setAttribute("data-recipe-video", dish.video || "");
            btn.setAttribute("data-recipe-ingredients", dish.ingredients);
            btn.setAttribute("data-recipe-steps", dish.steps);
            btn.innerHTML = '<i class="bi bi-play-circle me-1"></i>Watch AI Video &amp; Recipe';

            body.appendChild(kicker);
            body.appendChild(h6);
            body.appendChild(btn);
            card.appendChild(imgWrap);
            card.appendChild(body);
            needDishSlot.appendChild(card);
          }
        }
      };

      chipBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-need") || "energy";
          chipBtns.forEach((b) => b.classList.toggle("active", b === btn));
          renderNeed(k);
        });
      });

      renderNeed("energy");
    }

    if (swapsGrid) {
      const FOOD_SWAPS = [
        {
          oldItem: "Deep-Fried Potato Chips",
          oldNote: "320 kcal • High oil & sodium",
          newMatch: "Roasted Makhana",
          benefit: "Saves ~110 kcal • Oil-free crunch",
        },
        {
          oldItem: "Sugary Breakfast Cereal",
          oldNote: "390 kcal • Refined sugar spike",
          newMatch: "Oats & Berry",
          benefit: "High fiber • Sustained morning energy",
        },
        {
          oldItem: "Fried Samosa / Pakora",
          oldNote: "380 kcal • Trans fats & refined flour",
          newMatch: "Sprouted Moong",
          benefit: "Saves ~185 kcal • Protein & sprout fiber",
        },
        {
          oldItem: "Instant Maida Noodles",
          oldNote: "450 kcal • Low nutrition & excess salt",
          newMatch: "Millet Khichdi",
          benefit: "Saves ~100 kcal • Gut-friendly whole millet",
        },
        {
          oldItem: "White Bread & Jam",
          oldNote: "310 kcal • Low protein & quick crash",
          newMatch: "Avocado & Spinach",
          benefit: "Omega-3 healthy fats & leafy iron",
        },
        {
          oldItem: "Heavy Cream Curry & Naan",
          oldNote: "680 kcal • Excess saturated fat",
          newMatch: "Palak Dal",
          benefit: "Saves ~220 kcal • Balanced 50/25/25 plate",
        },
      ];

      swapsGrid.innerHTML = "";
      FOOD_SWAPS.forEach((sw) => {
        const dish = findRecipeByName(sw.newMatch);
        if (!dish) return;
        const col = document.createElement("div");
        col.className = "col-md-6";

        const card = document.createElement("div");
        card.className = "food-swap-card";

        const topRow = document.createElement("div");
        topRow.className = "d-flex justify-content-between align-items-center gap-2";
        const benefitBadge = document.createElement("span");
        benefitBadge.className = "badge bg-success-subtle text-success rounded-pill px-2 py-1";
        benefitBadge.style.fontSize = "0.72rem";
        benefitBadge.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>`;
        benefitBadge.appendChild(document.createTextNode(sw.benefit));
        const slotPill = document.createElement("span");
        slotPill.className = "text-muted fw-semibold";
        slotPill.style.fontSize = "0.72rem";
        slotPill.textContent = dish.category;
        topRow.appendChild(benefitBadge);
        topRow.appendChild(slotPill);

        const bodyRow = document.createElement("div");
        bodyRow.className = "d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 flex-grow-1";

        const oldBox = document.createElement("div");
        oldBox.className = "swap-side-old flex-fill";
        oldBox.innerHTML = `<div class="text-danger fw-bold" style="font-size:0.68rem;">INSTEAD OF</div><div class="fw-bold small text-dark">${sw.oldItem}</div><div class="text-muted" style="font-size:0.72rem;">${sw.oldNote}</div>`;

        const arrow = document.createElement("span");
        arrow.className = "swap-arrow-pill align-self-center";
        arrow.innerHTML = '<i class="bi bi-arrow-right"></i>';

        const newBox = document.createElement("div");
        newBox.className = "swap-side-new flex-fill d-flex align-items-center gap-2";
        const img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        img.style.cssText = "width:46px;height:46px;border-radius:0.6rem;object-fit:cover;flex-shrink:0;";
        const newText = document.createElement("div");
        newText.className = "min-w-0";
        newText.innerHTML = `<div class="text-brand fw-bold" style="font-size:0.68rem;">SWAP FOR</div>`;
        const newName = document.createElement("div");
        newName.className = "fw-bold small text-dark text-truncate";
        newName.textContent = dish.name;
        const newKcal = document.createElement("div");
        newKcal.className = "text-muted";
        newKcal.style.fontSize = "0.72rem";
        newKcal.textContent = `${dish.kcal} • ${dish.tag}`;
        newText.appendChild(newName);
        newText.appendChild(newKcal);
        newBox.appendChild(img);
        newBox.appendChild(newText);

        bodyRow.appendChild(oldBox);
        bodyRow.appendChild(arrow);
        bodyRow.appendChild(newBox);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-outline-brand rounded-pill align-self-start px-3";
        btn.setAttribute("data-recipe-trigger", "");
        btn.setAttribute("data-autoplay-video", "true");
        btn.setAttribute("data-recipe-name", dish.name);
        btn.setAttribute("data-recipe-category", dish.category);
        btn.setAttribute("data-recipe-image", dish.image);
        btn.setAttribute("data-recipe-video", dish.video || "");
        btn.setAttribute("data-recipe-ingredients", dish.ingredients);
        btn.setAttribute("data-recipe-steps", dish.steps);
        btn.innerHTML = '<i class="bi bi-play-circle me-1"></i>Watch Healthy Swap Recipe';

        card.appendChild(topRow);
        card.appendChild(bodyRow);
        card.appendChild(btn);
        col.appendChild(card);
        swapsGrid.appendChild(col);
      });
    }
  }

  // Initialize Admin Dashboard Chart.js graphs if data is provided
  if (typeof window.PORTAL_CHART_DATA !== "undefined" && typeof window.Chart !== "undefined") {
    const data = window.PORTAL_CHART_DATA;
    const palette = [
      "#0f766e",
      "#10b981",
      "#f59e0b",
      "#3b82f6",
      "#8b5cf6",
      "#ef4444",
    ];

    const renderChart = (canvasId, type, labels, values, labelTitle) => {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      new window.Chart(canvas, {
        type,
        data: {
          labels: labels && labels.length ? labels : ["No data"],
          datasets: [
            {
              label: labelTitle,
              data: values && values.length ? values : [0],
              backgroundColor: palette,
              borderRadius: type === "bar" ? 8 : 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: type !== "bar",
              position: "bottom",
            },
          },
          scales:
            type === "bar"
              ? {
                  y: {
                    beginAtZero: true,
                    ticks: { precision: 0 },
                  },
                }
              : {},
        },
      });
    };

    renderChart("ageChart", "bar", data.age?.labels, data.age?.values, "Respondents");
    renderChart("knowledgeChart", "doughnut", data.knowledge?.labels, data.knowledge?.values, "Knowledge");
    renderChart("fruitsChart", "bar", data.fruits?.labels, data.fruits?.values, "Responses");
    renderChart("interestChart", "pie", data.interest?.labels, data.interest?.values, "Interest");
    renderChart("featuresChart", "bar", data.features?.labels, data.features?.values, "Selections");
  }
});
