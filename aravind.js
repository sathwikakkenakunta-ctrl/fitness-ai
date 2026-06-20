window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }, 1500);
});

const themeToggle = document.getElementById("themeToggle");

function updateThemeIcon() {
    if (!themeToggle) return;
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
}

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
}

updateThemeIcon();

themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
    updateThemeIcon();
});

const heroAssessBtn = document.querySelector(".primary-btn");
const heroExerciseBtn = document.querySelector(".secondary-btn");

heroAssessBtn?.addEventListener("click", () => {
    document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" });
});

heroExerciseBtn?.addEventListener("click", () => {
    document.getElementById("exercise")?.scrollIntoView({ behavior: "smooth" });
});

const bodyForm = document.getElementById("bodyForm");

bodyForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const gender = document.getElementById("gender").value;
    const age = Number(document.getElementById("age").value);
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const activity = Number(document.getElementById("activity").value);

    if (!height || !weight || !age) {
        alert("Please fill all fields.");
        return;
    }

    const bmi = weight / ((height / 100) * (height / 100));
    let bmr = 0;
    if (gender === "Male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    const tdee = bmr * activity;
    const protein = weight * 2.2;
    const fat = weight * 0.9;
    const carbs = (tdee - protein * 4 - fat * 9) / 4;

    document.getElementById("bmiResult").textContent = bmi.toFixed(1);
    document.getElementById("bmrResult").textContent = Math.round(bmr);
    document.getElementById("tdeeResult").textContent = Math.round(tdee);
    document.getElementById("proteinResult").textContent = Math.round(protein) + " g";
    document.getElementById("fatResult").textContent = Math.round(fat) + " g";
    document.getElementById("carbResult").textContent = Math.round(carbs) + " g";

    drawMacroChart(protein, carbs, fat);
    generateRecommendation();
});

function drawMacroChart(protein, carbs, fat) {
    const canvas = document.getElementById("macroChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = 350;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const values = [protein, carbs, fat];
    const colors = ["#39ff88", "#00d9ff", "#ffcc00"];
    const labels = ["Protein", "Carbs", "Fat"];
    const max = Math.max(...values, 1);

    values.forEach((value, index) => {
        const height = (value / max) * 220;
        const x = 80 + index * 150;
        const y = 300 - height;
        ctx.fillStyle = colors[index];
        ctx.fillRect(x, y, 80, height);
        ctx.fillStyle = "#fff";
        ctx.font = "16px Poppins";
        ctx.fillText(labels[index], x, 330);
    });
}

const foods = [
    { name: "Chicken Breast", category: "Meat", calories: 165, protein: 31, carbs: 0, fat: 3.6, tag: "highprotein" },
    { name: "Eggs", category: "Eggs", calories: 155, protein: 13, carbs: 1, fat: 11, tag: "bulking" },
    { name: "Rice", category: "Indian Foods", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, tag: "bulking" },
    { name: "Oats", category: "Indian Foods", calories: 389, protein: 17, carbs: 66, fat: 7, tag: "bulking" },
    { name: "Milk", category: "Dairy", calories: 42, protein: 3.4, carbs: 5, fat: 1, tag: "bulking" },
    { name: "Paneer", category: "Dairy", calories: 265, protein: 18, carbs: 2, fat: 20, tag: "highprotein" },
    { name: "Apple", category: "Fruits", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, tag: "weightloss" },
    { name: "Banana", category: "Fruits", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, tag: "bulking" },
    { name: "Greek Yogurt", category: "Dairy", calories: 59, protein: 10, carbs: 3, fat: 0.4, tag: "cutting" },
    { name: "Fish", category: "Seafood", calories: 206, protein: 22, carbs: 0, fat: 12, tag: "highprotein" },
    { name: "Sweet Potato", category: "Vegetables", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, tag: "weightloss" },
    { name: "Peanut Butter", category: "Snacks", calories: 588, protein: 25, carbs: 20, fat: 50, tag: "bulking" }
];

const foodGrid = document.getElementById("foodGrid");

function formatFoodTag(tag) {
    const map = {
        highprotein: "High Protein",
        lowcarb: "Low Carb",
        weightloss: "Weight Loss",
        bulking: "Bulking",
        cutting: "Cutting"
    };
    return map[tag] || tag.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
}

function renderFoods(data) {
    if (!foodGrid) return;
    foodGrid.innerHTML = "";
    data.forEach((food) => {
        foodGrid.innerHTML += `
        <div class="food-card">
            <div class="food-name">${food.name}</div>
            <div class="food-category">${food.category}</div>
            <div class="food-macros">
                <div><strong>Calories</strong>${food.calories}</div>
                <div><strong>Protein</strong>${food.protein}g</div>
                <div><strong>Carbs</strong>${food.carbs}g</div>
                <div><strong>Fat</strong>${food.fat}g</div>
            </div>
            <div class="food-tags">
                <span class="food-tag tag-${food.tag}">${formatFoodTag(food.tag)}</span>
            </div>
        </div>
        `;
    });
}

renderFoods(foods);

const searchInput = document.getElementById("foodSearch");
searchInput?.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = foods.filter((food) => food.name.toLowerCase().includes(term));
    renderFoods(filtered);
});

const foodFilter = document.getElementById("foodFilter");
foodFilter?.addEventListener("change", (e) => {
    const value = e.target.value;
    if (value === "all") {
        renderFoods(foods);
        return;
    }
    const filtered = foods.filter((food) => food.tag === value);
    renderFoods(filtered);
});

const dietPlans = {
    Bulking: {
        Vegetarian: {
            breakfast: ["100g Oats", "2 Bananas", "300ml Milk"],
            lunch: ["200g Rice", "150g Paneer", "Salad"],
            dinner: ["150g Paneer", "3 Chapati", "Vegetables"],
            preworkout: ["Banana", "Black Coffee"],
            postworkout: ["Milk", "Paneer"],
            calories: 3200,
            protein: 150,
            carbs: 420,
            fat: 90
        },
        "Non Vegetarian": {
            breakfast: ["100g Oats", "4 Eggs", "Milk"],
            lunch: ["250g Rice", "200g Chicken"],
            dinner: ["200g Chicken", "3 Chapati"],
            preworkout: ["Banana", "Coffee"],
            postworkout: ["Chicken Breast"],
            calories: 3400,
            protein: 190,
            carbs: 430,
            fat: 85
        }
    },
    Cutting: {
        Vegetarian: {
            breakfast: ["Oats", "Apple"],
            lunch: ["Paneer", "Vegetables"],
            dinner: ["Salad", "Greek Yogurt"],
            preworkout: ["Black Coffee"],
            postworkout: ["Paneer"],
            calories: 1900,
            protein: 140,
            carbs: 140,
            fat: 55
        },
        "Non Vegetarian": {
            breakfast: ["Egg Whites", "Apple"],
            lunch: ["Chicken Breast", "Vegetables"],
            dinner: ["Fish", "Salad"],
            preworkout: ["Coffee"],
            postworkout: ["Chicken"],
            calories: 1800,
            protein: 170,
            carbs: 120,
            fat: 50
        }
    },
    Maintenance: {
        Vegetarian: {
            breakfast: ["Oats", "Milk"],
            lunch: ["Rice", "Paneer"],
            dinner: ["Chapati", "Vegetables"],
            preworkout: ["Banana"],
            postworkout: ["Milk"],
            calories: 2500,
            protein: 120,
            carbs: 280,
            fat: 70
        },
        "Non Vegetarian": {
            breakfast: ["Eggs", "Oats"],
            lunch: ["Rice", "Chicken"],
            dinner: ["Fish", "Vegetables"],
            preworkout: ["Banana"],
            postworkout: ["Chicken"],
            calories: 2600,
            protein: 150,
            carbs: 280,
            fat: 75
        }
    }
};

const generateDietBtn = document.getElementById("generateDiet");
generateDietBtn?.addEventListener("click", generateDietPlan);

function generateDietPlan() {
    const goal = document.getElementById("dietGoal").value;
    const type = document.getElementById("dietType").value;
    const weight = Number(document.getElementById("dietWeight").value);
    const budget = Number(document.getElementById("budget").value);
    const result = document.getElementById("dietResult");
    if (!result) return;
    const plan = dietPlans[goal]?.[type];
    if (!plan) {
        result.innerHTML = `<div class="meal-card"><div class="meal-title">No plan found</div><p>Please choose a valid goal and diet type.</p></div>`;
        return;
    }
    const budgetText = budget ? `Budget target: ${budget}` : "Budget target: Not set";
    const weightText = weight ? `Target weight: ${weight} kg` : "Target weight: Not set";
    result.innerHTML = `
    <div class="meal-card"><div class="meal-title">Breakfast</div>${plan.breakfast.map(item => `<div class="meal-food">${item}</div>`).join("")}</div>
    <div class="meal-card"><div class="meal-title">Lunch</div>${plan.lunch.map(item => `<div class="meal-food">${item}</div>`).join("")}</div>
    <div class="meal-card"><div class="meal-title">Dinner</div>${plan.dinner.map(item => `<div class="meal-food">${item}</div>`).join("")}</div>
    <div class="meal-card"><div class="meal-title">Pre Workout</div>${plan.preworkout.map(item => `<div class="meal-food">${item}</div>`).join("")}</div>
    <div class="meal-card"><div class="meal-title">Post Workout</div>${plan.postworkout.map(item => `<div class="meal-food">${item}</div>`).join("")}</div>
    <div class="total-macros"><h2>Total Daily Intake</h2><br><p>${weightText}</p><p>${budgetText}</p><p>Calories: ${plan.calories} kcal</p><p>Protein: ${plan.protein} g</p><p>Carbs: ${plan.carbs} g</p><p>Fat: ${plan.fat} g</p><p>Water: 3.5 - 4.5 Liters</p></div>
    `;
}

const muscleExercises = {
    chest: ["Bench Press", "Incline Press", "Push Ups", "Chest Fly"],
    shoulders: ["Overhead Press", "Lateral Raise", "Front Raise"],
    biceps: ["Barbell Curl", "Hammer Curl", "Cable Curl"],
    triceps: ["Pushdown", "Skull Crusher", "Dips"],
    abs: ["Crunches", "Leg Raises", "Plank"],
    legs: ["Squat", "Lunge", "Leg Press"]
};

const muscles = document.querySelectorAll(".muscle");
muscles.forEach((muscle) => {
    muscle.addEventListener("click", () => {
        muscles.forEach((m) => m.classList.remove("active"));
        muscle.classList.add("active");
        renderMuscleExercises(muscle.id);
    });
});

function renderMuscleExercises(muscleName) {
    const output = document.getElementById("muscleExercises");
    if (!output) return;
    output.innerHTML = "";
    const list = muscleExercises[muscleName];
    if (!list) {
        output.innerHTML = `<div class="muscle-exercise-card"><h3>Select a muscle</h3><p>Click on the body diagram to show exercises.</p></div>`;
        return;
    }
    list.forEach((exercise) => {
        output.innerHTML += `
        <div class="muscle-exercise-card"><h3>${exercise}</h3><p>Targets: ${muscleName}</p></div>
        `;
    });
}

const exerciseLibrary = [
    { name: "Bench Press", muscle: "Chest", difficulty: "beginner", steps: ["Lie on bench", "Grip bar", "Lower to chest", "Press upward"], mistakes: ["Bouncing bar", "Partial reps"], tips: ["Control movement", "Keep feet planted"] },
    { name: "Incline Press", muscle: "Chest", difficulty: "intermediate", steps: ["Set incline bench", "Lower dumbbells", "Press upward"], mistakes: ["Elbows too wide"], tips: ["Slow eccentric"] },
    { name: "Pull Up", muscle: "Back", difficulty: "advanced", steps: ["Grip bar", "Pull chest upward"], mistakes: ["Swinging body"], tips: ["Full range of motion"] },
    { name: "Barbell Row", muscle: "Back", difficulty: "intermediate", steps: ["Bend hips", "Pull bar to waist"], mistakes: ["Rounded back"], tips: ["Keep chest up"] },
    { name: "Squat", muscle: "Legs", difficulty: "beginner", steps: ["Stand shoulder width", "Sit back", "Drive upward"], mistakes: ["Knees cave in"], tips: ["Keep chest up"] },
    { name: "Lunge", muscle: "Legs", difficulty: "beginner", steps: ["Step forward", "Lower body", "Push back"], mistakes: ["Short stride"], tips: ["Control balance"] },
    { name: "Overhead Press", muscle: "Shoulders", difficulty: "intermediate", steps: ["Press bar overhead"], mistakes: ["Arching lower back"], tips: ["Brace core"] },
    { name: "Lateral Raise", muscle: "Shoulders", difficulty: "beginner", steps: ["Raise arms sideways"], mistakes: ["Using momentum"], tips: ["Light weights"] },
    { name: "Hammer Curl", muscle: "Biceps", difficulty: "beginner", steps: ["Curl dumbbells"], mistakes: ["Swinging body"], tips: ["Slow tempo"] },
    { name: "Tricep Pushdown", muscle: "Triceps", difficulty: "beginner", steps: ["Push rope downward"], mistakes: ["Elbows moving"], tips: ["Keep elbows tucked"] },
    { name: "Crunches", muscle: "Abs", difficulty: "beginner", steps: ["Lift shoulders"], mistakes: ["Pulling neck"], tips: ["Engage core"] },
    { name: "Plank", muscle: "Abs", difficulty: "beginner", steps: ["Hold straight body"], mistakes: ["Hips sagging"], tips: ["Keep core tight"] }
];

function renderExerciseLibrary() {
    const grid = document.getElementById("exerciseGrid");
    if (!grid) return;
    grid.innerHTML = "";
    exerciseLibrary.forEach((exercise) => {
        grid.innerHTML += `
        <div class="exercise-card">
            <div class="exercise-name">${exercise.name}</div>
            <div class="exercise-muscle">${exercise.muscle}</div>
            <div class="difficulty ${exercise.difficulty}">${exercise.difficulty}</div>
            <div class="exercise-info">
                <p><strong>Steps:</strong><br>${exercise.steps.join("<br>")}</p>
                <p><strong>Mistakes:</strong><br>${exercise.mistakes.join("<br>")}</p>
                <p><strong>Tips:</strong><br>${exercise.tips.join("<br>")}</p>
            </div>
        </div>
        `;
    });
}

renderExerciseLibrary();

const workoutPlans = {
    Beginner: {
        Monday: ["Push Ups - 3 x 12", "Bench Press - 3 x 10", "Tricep Pushdown - 3 x 12"],
        Tuesday: ["Pull Ups - 3 x 6", "Barbell Row - 3 x 10", "Hammer Curl - 3 x 12"],
        Wednesday: ["Rest Day"],
        Thursday: ["Squats - 3 x 12", "Lunges - 3 x 10", "Leg Press - 3 x 12"],
        Friday: ["Shoulder Press - 3 x 10", "Lateral Raise - 3 x 15"],
        Saturday: ["Plank - 3 x 30 sec", "Crunches - 3 x 20"],
        Sunday: ["Rest Day"]
    },
    Intermediate: {
        Monday: ["Bench Press - 4 x 8", "Incline Press - 4 x 10", "Cable Fly - 3 x 15"],
        Tuesday: ["Pull Ups - 4 x 8", "Lat Pulldown - 4 x 10", "Barbell Row - 4 x 8"],
        Wednesday: ["Squat - 4 x 8", "Leg Press - 4 x 12"],
        Thursday: ["Shoulder Press - 4 x 8", "Lateral Raise - 4 x 15"],
        Friday: ["Biceps + Triceps"],
        Saturday: ["Abs + Cardio"],
        Sunday: ["Rest Day"]
    },
    Advanced: {
        Monday: ["Heavy Push Day"],
        Tuesday: ["Heavy Pull Day"],
        Wednesday: ["Heavy Legs Day"],
        Thursday: ["Upper Body"],
        Friday: ["Lower Body"],
        Saturday: ["Arms + Abs"],
        Sunday: ["Active Recovery"]
    }
};

const workoutBtn = document.getElementById("generateWorkout");
workoutBtn?.addEventListener("click", generateWorkout);

function generateWorkout() {
    const level = document.getElementById("experience").value;
    const output = document.getElementById("workoutOutput");
    if (!output) return;
    output.innerHTML = "";
    const plan = workoutPlans[level] || {};
    Object.keys(plan).forEach((day) => {
        output.innerHTML += `
        <div class="workout-day">
            <h3>${day}</h3>
            <ul>${plan[day].map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        `;
    });
}

let progressData = [];
try {
    progressData = JSON.parse(localStorage.getItem("fitverseProgress")) || [];
} catch {
    progressData = [];
}

const saveProgressBtn = document.getElementById("saveProgress");
saveProgressBtn?.addEventListener("click", saveProgress);

function saveProgress() {
    const weight = Number(document.getElementById("trackWeight").value);
    if (!weight) return;
    progressData.push(weight);
    localStorage.setItem("fitverseProgress", JSON.stringify(progressData));
    drawProgressChart();
    addXP(10);
    document.getElementById("trackWeight").value = "";
}

function drawProgressChart() {
    const canvas = document.getElementById("progressChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = 400;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (progressData.length < 2) return;
    ctx.beginPath();
    ctx.strokeStyle = "#00d9ff";
    ctx.lineWidth = 4;
    progressData.forEach((weight, index) => {
        const x = index * (canvas.width / (progressData.length - 1));
        const y = canvas.height - Math.min(weight * 3, canvas.height - 20);
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
}

drawProgressChart();

let waterAmount = Number(localStorage.getItem("fitverseWater")) || 0;
const waterGoal = 3000;
const drinkWaterBtn = document.getElementById("drinkWater");
drinkWaterBtn?.addEventListener("click", () => {
    waterAmount += 250;
    if (waterAmount > waterGoal) {
        waterAmount = waterGoal;
    }
    updateWater();
    addXP(2);
});

function updateWater() {
    const fill = document.getElementById("waterFill");
    const text = document.getElementById("waterText");
    if (!fill || !text) return;
    const percentage = Math.min((waterAmount / waterGoal) * 100, 100);
    fill.style.height = percentage + "%";
    text.textContent = `${waterAmount} / ${waterGoal} ml`;
    localStorage.setItem("fitverseWater", waterAmount);
}

updateWater();

let steps = Number(localStorage.getItem("fitverseSteps")) || 0;
const stepBtn = document.getElementById("simulateSteps");
stepBtn?.addEventListener("click", () => {
    const added = Math.floor(Math.random() * 1000) + 200;
    steps += added;
    localStorage.setItem("fitverseSteps", steps);
    updateSteps();
    addXP(5);
});

function updateSteps() {
    const count = document.getElementById("stepCount");
    if (!count) return;
    count.textContent = steps.toLocaleString();
}

updateSteps();

let xp = Number(localStorage.getItem("fitverseXP")) || 0;

function addXP(amount) {
    xp += amount;
    localStorage.setItem("fitverseXP", xp);
    updateXP();
}

function updateXP() {
    const fill = document.getElementById("xpFill");
    const levelText = document.getElementById("levelText");
    if (!fill || !levelText) return;
    const level = Math.floor(xp / 100) + 1;
    const percentage = xp % 100;
    fill.style.width = percentage + "%";
    levelText.textContent = `Level ${level}`;
    updateAchievementBadges();
}

function updateAchievementBadges() {
    const badgesElement = document.querySelector(".badges");
    if (!badgesElement) return;
    const items = [];
    if (xp >= 10) items.push("🏆 First Workout");
    if (streak >= 7) items.push("🔥 7 Day Streak");
    if (streak >= 30) items.push("💪 30 Day Streak");
    if (xp >= 200) items.push("⚡ Level Master");
    if (xp >= 500) items.push("👑 Fitness Legend");
    if (streak >= 100) items.push("👑 100 Day Beast");
    if (progressData.length >= 10) items.push("🏅 10 Check-ins");
    if (steps >= 100000) items.push("🏅 100K Steps");
    if (!items.length) items.push("🚀 Start your first session");
    badgesElement.innerHTML = items.map((name) => `<span>${name}</span>`).join("");
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll("section").forEach((section) => {
    section.classList.add("fade-up");
    observer.observe(section);
});

const today = new Date().toDateString();
const lastVisit = localStorage.getItem("fitverseLastVisit");
if (lastVisit !== today) {
    localStorage.setItem("fitverseLastVisit", today);
}

function updateDashboardStats() {
    console.log("Weight Entries:", progressData.length);
    console.log("Water Intake:", waterAmount);
    console.log("Steps:", steps);
    console.log("XP:", xp);
}

updateDashboardStats();

window.addEventListener("beforeunload", () => {
    localStorage.setItem("fitverseProgress", JSON.stringify(progressData));
    localStorage.setItem("fitverseWater", waterAmount);
    localStorage.setItem("fitverseSteps", steps);
    localStorage.setItem("fitverseXP", xp);
});

const particleContainer = document.getElementById("particles-container");
function createParticle() {
    if (!particleContainer) return;
    const particle = document.createElement("div");
    particle.classList.add("particle");
    const size = Math.random() * 8 + 2;
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = Math.random() * 10 + 8 + "s";
    particle.style.opacity = String(Math.random());
    particleContainer.appendChild(particle);
    setTimeout(() => particle.remove(), 18000);
}
setInterval(createParticle, 300);

const FitnessCalculators = {
    bmi(weight, height) {
        return (weight / ((height / 100) * (height / 100))).toFixed(1);
    },
    bmr(gender, weight, height, age) {
        if (gender === "Male") {
            return Math.round(10 * weight + 6.25 * height - 5 * age + 5);
        }
        return Math.round(10 * weight + 6.25 * height - 5 * age - 161);
    },
    protein(weight) {
        return Math.round(weight * 2.2);
    },
    idealWeight(height) {
        return Math.round(22 * ((height / 100) * (height / 100)));
    }
};

function estimateBodyFat(gender, waist, neck, height) {
    if (gender === "Male") {
        const bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
        return bodyFat.toFixed(1);
    }
    return "25.0";
}

let streak = Number(localStorage.getItem("fitverseStreak")) || 0;
const todayDate = new Date().toDateString();
const savedDate = localStorage.getItem("fitverseStreakDate");
if (savedDate !== todayDate) {
    streak++;
    localStorage.setItem("fitverseStreak", streak);
    localStorage.setItem("fitverseStreakDate", todayDate);
}

function generateRecommendation() {
    const bmi = Number(document.getElementById("bmiResult")?.textContent);
    if (!bmi) return;
    let recommendation = "";
    if (bmi < 18.5) {
        recommendation = "You are underweight. Increase calories and focus on strength training.";
    } else if (bmi < 25) {
        recommendation = "You are in a healthy range. Focus on lean muscle growth.";
    } else {
        recommendation = "Focus on fat loss through calorie control and cardio.";
    }
    createRecommendationCard(recommendation);
}

function createRecommendationCard(message) {
    let card = document.getElementById("aiRecommendation");
    if (!card) {
        card = document.createElement("div");
        card.id = "aiRecommendation";
        card.className = "glass-card";
        card.style.position = "fixed";
        card.style.right = "20px";
        card.style.bottom = "20px";
        card.style.maxWidth = "320px";
        card.style.zIndex = "10000";
        document.body.appendChild(card);
    }
    card.innerHTML = `
    <h2>🤖 AI Recommendation</h2>
    <p>${message}</p>
    `;
}

const quotes = [
    "Discipline beats motivation.",
    "Every rep counts.",
    "Strong today. Stronger tomorrow.",
    "Your only competition is you.",
    "Results require consistency.",
    "Progress not perfection.",
    "No excuses. Just effort.",
    "Train hard. Recover harder.",
    "Small steps create big changes.",
    "Push beyond limits."
];

function showRandomQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteBox = document.createElement("div");
    quoteBox.className = "quote-popup";
    quoteBox.innerHTML = `💡 ${quote}`;
    document.body.appendChild(quoteBox);
    setTimeout(() => quoteBox.remove(), 5000);
}
setInterval(showRandomQuote, 45000);

function caloriesBurned(activity, minutes) {
    const MET = { walking: 3.5, jogging: 7, running: 10, cycling: 8, swimming: 9 };
    const weight = 70;
    return Math.round((MET[activity] * 3.5 * weight) / 200 * minutes);
}

function recoveryTime(muscle) {
    const recoveryDatabase = { Chest: 48, Back: 48, Legs: 72, Shoulders: 48, Biceps: 24, Triceps: 24, Abs: 24 };
    return recoveryDatabase[muscle] || 48;
}

function generateWeeklySummary() {
    return {
        weightEntries: progressData.length,
        water: waterAmount,
        steps: steps,
        xp: xp,
        streak: streak
    };
}

function celebrate() {
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.top = "-20px";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

if (xp >= 500) {
    celebrate();
}

function unlockAchievement(name) {
    const badges = document.querySelector(".badges");
    if (!badges) return;
    const span = document.createElement("span");
    span.textContent = "🏅 " + name;
    badges.appendChild(span);
}

if (progressData.length >= 10) unlockAchievement("10 Check-ins");
if (steps >= 100000) unlockAchievement("100K Steps");

function fitnessScore() {
    let score = 0;
    score += Math.min(streak, 100);
    score += Math.min(xp / 10, 100);
    score += Math.min(steps / 1000, 100);
    return Math.round(score);
}

updateXP();
updateAchievementBadges();

console.log("FITVERSE AI READY 🚀");
console.log("30 Min Run Burns:", caloriesBurned("running", 30), "kcal");
console.log(generateWeeklySummary());
console.log("Current Streak:", streak);
console.log("Fitness Score:", fitnessScore());
