
// 1. 食物資料庫

const food_menu = {

    "飯類": [
        "炒飯", "咖哩飯", "蛋包飯",
        "便當", "壽司", "滷肉飯",
        "丼飯", "粥", "飯糰",
        "燉飯", "烤肉飯", "燴飯", "雞腿飯"
    ],

    "麵類": [
        "炒麵", "義大利麵", "牛肉麵",
        "乾麵", "河粉", "拉麵",
        "米粉", "粄條", "烏龍麵",
        "螺螄粉", "炒泡麵", "鍋燒意麵"
    ],

    "麵包及西式類": [
        "Pizza", "漢堡", "吐司",
        "可頌", "三明治"
    ],

    "餃子及包子類": [
        "水餃", "煎餃", "鍋貼",
        "蒸餃", "小籠包", "刈包", "蔥肉包"
    ],

    "其他料理": [
        "火鍋", "牛排", "麻辣燙",
        "生魚片", "茶泡飯", "燒烤",
        "鹽酥雞", "鐵板燒", "炸雞", "蔥油餅"
    ],

    "早餐類": [
        "蛋餅", "吐司", "三明治",
        "漢堡", "飯糰", "蘿蔔糕",
        "蔥油餅", "饅頭", "燒餅", "可頌"
    ],
    "消夜類": [
    "地瓜球", "鹽酥雞", "炸雞",
    "燒烤", "蔥油餅", "麻辣燙",
    "鍋貼", "水餃", "炒泡麵"
    ]
};


// 2. 原本的轉盤配色

const colors = [
    "#F6BD60", "#F28482", "#84A59D",
    "#F7E7A1", "#B8C0FF", "#CDB4DB"
];


// 3. 原本的機器人台詞

const blind_messages = [
    "這個感覺超好吃！",
    "命運今天對主人真好！",
    "我已經聞到香味了！",
    "決定了！今天就吃這個！",
    "主人，這是命運的安排！"
];

const blind_emojis = [
    "🤩", "😋", "🥳", "😆", "😍", "🤤"
];


// 4. 機器人反應

function robot_react(emoji, message) {

    document.getElementById("robot").textContent = emoji;

    document.getElementById("message").textContent = message;

}


// 5. 隨機選擇工具

function random_choice(items) {

    return items[Math.floor(Math.random() * items.length)];

}


// 6. 全食物抽盲

function random_food() {

    const all_food = [...new Set(
        Object.values(food_menu).flat()
    )];

    const food = random_choice(all_food);
    const message = random_choice(blind_messages);
    const emoji = random_choice(blind_emojis);

    robot_react(
        emoji,
        `🎲 ${message}\n今天吃：${food}`
    );
    openRecordPopup(food, true);
    showFoodInfo(food);

}


// 7. 主畫面按鈕

const mealMenu = document.getElementById("mealMenu");

document.getElementById("eatButton").onclick = function() {

    mealMenu.hidden = !mealMenu.hidden;

    robot_react(
        "😋",
        "主人！現在想吃哪一餐呢？"
    );

};

document.getElementById("randomButton").onclick = random_food;


// 8. 用餐時段選擇

document.getElementById("breakfastButton").onclick = function() {
    robot_react("🌤️", "早安！來選早餐吧！");
};

document.getElementById("mainMealButton").onclick = function() {
    robot_react("😋", "今天的正餐想吃什麼？");
};

document.getElementById("nightMealButton").onclick = function() {
    robot_react("🤤", "主人想吃點消夜嗎？");
};


// 9. 消夜設定

const settingsPanel = document.getElementById("settingsPanel");
const nightToggle = document.getElementById("nightToggle");
const budgetToggle = document.getElementById("budgetToggle");

document.getElementById("settingsButton").onclick = function() {

    settingsPanel.hidden = !settingsPanel.hidden;

};

function updateSettings() {

    document.getElementById("nightMealButton").hidden =
        !nightToggle.checked;

    budgetToggle.disabled = !nightToggle.checked;

}

nightToggle.onchange = updateSettings;

updateSettings();
// 10. 用餐時段對應的食物分類

const meal_categories = {

    "早餐類": [
        "早餐類"
    ],

    "午餐晚餐類": [
        "飯類",
        "麵類",
        "麵包及西式類",
        "餃子及包子類",
        "其他料理"
    ],

    "消夜類": [
        "消夜類"
    ]

};


// 11. 顯示食物分類
let selectedMeal = "";
function showCategories(meal) {

    selectedMeal = meal;

    mealMenu.hidden = true;

    const panel = document.getElementById("categoryMenu");
    const buttons = document.getElementById("categoryButtons");

    panel.hidden = false;

    document.getElementById("categoryTitle").textContent = meal;

    buttons.innerHTML = "";

    meal_categories[meal].forEach(category => {

        const button = document.createElement("button");

        button.textContent = category;

        button.onclick = function() {

            robot_react("😋", `主人想吃${category}！`);
            openWheel(category);

        };

        buttons.appendChild(button);

    });

}


// 12. 連接用餐按鈕

document.getElementById("breakfastButton").onclick =
    () => showCategories("早餐類");

document.getElementById("mainMealButton").onclick =
    () => showCategories("午餐晚餐類");

document.getElementById("nightMealButton").onclick =
    () => showCategories("消夜類");


// 13. 返回上一頁

document.getElementById("backButton").onclick = function() {

    document.getElementById("categoryMenu").hidden = true;

    mealMenu.hidden = false;

};
// 14. 轉盤基本設定

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

let currentFoods = [];
let rotation = 0;


// 15. 繪製彩色轉盤

function drawWheel(angle) {

    ctx.clearRect(0, 0, 400, 400);

    const extent = 2 * Math.PI / currentFoods.length;

    currentFoods.forEach((food, i) => {

        const start = angle + i * extent;
        const end = start + extent;

        ctx.beginPath();
        ctx.moveTo(200, 200);
        ctx.arc(200, 200, 170, start, end);
        ctx.closePath();

        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();

        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.stroke();

        const middle = start + extent / 2;

        ctx.fillStyle = "#49352A";
        ctx.font = "bold 14px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            food,
            200 + Math.cos(middle) * 110,
            200 + Math.sin(middle) * 110
        );

    });

    // 中心圓
    ctx.beginPath();
    ctx.arc(200, 200, 25, 0, 2 * Math.PI);
    ctx.fillStyle = "white";
    ctx.fill();

    ctx.fillStyle = "#49352A";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("吃", 200, 200);

    // 上方指針
    ctx.beginPath();
    ctx.moveTo(185, 15);
    ctx.lineTo(215, 15);
    ctx.lineTo(200, 50);
    ctx.closePath();

    ctx.fillStyle = "#E76F51";
    ctx.fill();

}
// 16. 開啟轉盤

function openWheel(category) {

    currentFoods = food_menu[category];
    rotation = 0;

    document.getElementById("categoryMenu").hidden = true;
    document.getElementById("mealMenu").hidden = true;
    document.getElementById("wheelPanel").hidden = false;

    document.getElementById("wheelTitle").textContent =
        category + "選餐轉盤";

    document.getElementById("wheelResult").textContent =
        "按下開始轉盤，決定今天吃什麼！";

    drawWheel(rotation);

}


// 17. 返回分類

document.getElementById("wheelBackButton").onclick = function() {

    document.getElementById("wheelPanel").hidden = true;
    document.getElementById("categoryMenu").hidden = false;

};
// 18. 轉盤動畫

const spinButton = document.getElementById("spinButton");
const blindButton = document.getElementById("blindButton");
const wheelBackButton = document.getElementById("wheelBackButton");

let isSpinning = false;

function spinWheel() {

    if (isSpinning || currentFoods.length === 0) return;

    isSpinning = true;

    spinButton.disabled = true;
    blindButton.disabled = true;
    wheelBackButton.disabled = true;

    robot_react("🤔", "讓我看看今天的命運會是什麼！");

    const index = Math.floor(
        Math.random() * currentFoods.length
    );

    const food = currentFoods[index];
    const fullTurn = 2 * Math.PI;
    const extent = fullTurn / currentFoods.length;

    // 讓選中的食物對準上方指針
    const target = -Math.PI / 2 - (index + 0.5) * extent;

    const difference =
        ((target - rotation) % fullTurn + fullTurn) % fullTurn;

    const start = rotation;
    const final = rotation + difference + 5 * fullTurn;

    const duration = 2400;
    const startTime = performance.now();

    function animate(now) {

        const t = Math.min((now - startTime) / duration, 1);

        // 慢慢減速
        const eased = 1 - Math.pow(1 - t, 3);

        rotation = start + (final - start) * eased;

        drawWheel(rotation);

        if (t < 1) {

            requestAnimationFrame(animate);

        } else {

            rotation = final % fullTurn;
            drawWheel(rotation);

            document.getElementById("wheelResult").textContent =
                `🎉 今天決定吃：${food}！`;

            robot_react("😆", `噹噹！今天吃${food}！`);

            syncMealToBudget(food);
            showFoodInfo(food);

            isSpinning = false;

            spinButton.disabled = false;
            blindButton.disabled = false;
            wheelBackButton.disabled = false;

        }

    }

    requestAnimationFrame(animate);

}

spinButton.onclick = spinWheel;
// 19. 分類抽盲

function blindPick() {

    if (isSpinning || currentFoods.length === 0) return;

    const food = random_choice(currentFoods);
    const message = random_choice(blind_messages);
    const emoji = random_choice(blind_emojis);

    document.getElementById("wheelResult").textContent =
        `🎲 抽盲結果：${food}！`;

    robot_react(
        emoji,
        `🎲 ${message}\n今天吃：${food}`
    );
    syncMealToBudget(food);
    showFoodInfo(food);

}

blindButton.onclick = blindPick;
// 20. 每日預算設定

const dailyBudget = document.getElementById("dailyBudget");

document.querySelectorAll("#budgetPresets button")
    .forEach(button => {

        button.onclick = function() {

            dailyBudget.value = button.dataset.budget;

        };

    });
    // 21. 每日用餐資料

const dailyMeals = [

    { name: "早餐", emoji: "🌤️", food: "", price: 0 },
    { name: "午餐", emoji: "☀️", food: "", price: 0 },
    { name: "晚餐", emoji: "🌙", food: "", price: 0 },
    { name: "消夜", emoji: "🍢", food: "", price: 0 }

];

// 22. 顯示用餐卡片

function renderMealCards() {

    const container = document.getElementById("mealCards");

    container.innerHTML = "";

    dailyMeals.forEach((meal, index) => {

        if (meal.name === "消夜" &&
            (!nightToggle.checked || !budgetToggle.checked)) {
            return;
        }

        const card = document.createElement("div");

        card.className = "meal-card";

        card.innerHTML = `
            <div class="meal-header">

                <div>
                    <div class="meal-name">
                        ${meal.emoji} ${meal.name}
                    </div>

                    <input class="meal-food-input"
                           placeholder="輸入餐點">
                </div>

                <div>
                    NT$
                    <input class="meal-price-input"
                           type="number"
                           min="0"
                           step="1">
                </div>

            </div>

            <div class="meal-actions">

                <label>
                    <input type="checkbox"
                           class="purchase-check">
                    已購買
                </label>

                <button class="change-meal">
                    換一個
                </button>

            </div>
        `;

        container.appendChild(card);

        const foodInput =
            card.querySelector(".meal-food-input");

        const priceInput =
            card.querySelector(".meal-price-input");

        const purchased =
            card.querySelector(".purchase-check");

        const changeButton =
            card.querySelector(".change-meal");
        changeButton.onclick = function() {
        changeMeal(index);
        };

        foodInput.value = meal.food;
        priceInput.value = meal.price;
        purchased.checked = Boolean(meal.purchased);

        foodInput.disabled = purchased.checked;
        priceInput.disabled = purchased.checked;
        changeButton.disabled = purchased.checked;

        foodInput.oninput = function() {
            meal.food = foodInput.value;
        };

        priceInput.oninput = function() {

            meal.price = Math.max(
                0, Number(priceInput.value) || 0
            );

            updateBudget();

        };

        purchased.onchange = function() {

            meal.purchased = purchased.checked;

            foodInput.disabled = purchased.checked;
            priceInput.disabled = purchased.checked;
            changeButton.disabled = purchased.checked;

            updateBudget();

        };

    });

}

// 23. 連接消夜預算設定

nightToggle.addEventListener("change", renderMealCards);

budgetToggle.addEventListener("change", renderMealCards);

renderMealCards();
// 24. 計算每日預算

function updateBudget() {

    const budget = Math.max(
        0, Number(dailyBudget.value) || 0
    );

    let spent = 0;
    let planned = 0;

    dailyMeals.forEach(meal => {

        if (meal.name === "消夜" &&
            (!nightToggle.checked || !budgetToggle.checked)) {
            return;
        }

        if (meal.purchased) {
            spent += meal.price;
        } else {
            planned += meal.price;
        }

    });

    const remaining = budget - spent;
    const finalRemaining = budget - spent - planned;

    document.getElementById("spentAmount").textContent =
        `$${spent}`;

    document.getElementById("plannedAmount").textContent =
        `$${planned}`;

    document.getElementById("remainingAmount").textContent =
        `$${remaining}`;

    document.getElementById("finalAmount").textContent =
        `$${finalRemaining}`;

    // 計算進度條比例

    const spentPercent = Math.min(
        100, spent / Math.max(budget, 1) * 100
    );

    const plannedPercent = Math.min(
        100 - spentPercent,
        planned / Math.max(budget, 1) * 100
    );

    document.getElementById("spentBar").style.width =
        spentPercent + "%";

    document.getElementById("plannedBar").style.width =
        plannedPercent + "%";

    // 超出預算提醒

    document.getElementById("budgetWarning").textContent =
        finalRemaining < 0
        ? `⚠️ 主人！預計超出預算 ${-finalRemaining} 元！`
        : "";

    document.getElementById("remainingAmount").style.color =
        remaining < 0 ? "#C94C4C" : "#43816B";

    document.getElementById("finalAmount").style.color =
        finalRemaining < 0 ? "#C94C4C" : "#43816B";

}


// 25. 即時更新預算

dailyBudget.addEventListener("input", updateBudget);

document.querySelectorAll("#budgetPresets button")
    .forEach(button => {
        button.addEventListener("click", updateBudget);
    });

nightToggle.addEventListener("change", updateBudget);

budgetToggle.addEventListener("change", updateBudget);

updateBudget();

// 26. 選餐結果同步至記帳本

function saveMeal(food, mealName) {

    const meal = dailyMeals.find(
        item => item.name === mealName
    );

    if (!meal) return;

    if (meal.purchased) {
        alert("這一餐已經購買囉！不能直接覆蓋。");
        return;
    }

    meal.food = food;
    meal.price = 0;

    renderMealCards();
    updateBudget();

}


function syncMealToBudget(food) {

    if (selectedMeal === "早餐類") {
        saveMeal(food, "早餐");
    }

    if (selectedMeal === "午餐晚餐類") {
        openRecordPopup(food);
    }

    if (selectedMeal === "消夜類") {

        if (nightToggle.checked &&
            budgetToggle.checked) {

            saveMeal(food, "消夜");

        }

    }

}
// 27. 選擇午餐或晚餐

function openRecordPopup(food, showAll = false) {

    const popup =
        document.getElementById("recordPopup");

    document.getElementById("recordFood").textContent =
        "本次抽選：" + food;

    popup.hidden = false;

    document.getElementById("recordBreakfast").hidden =
      !showAll;

    document.getElementById("recordNight").hidden =
      !showAll || !nightToggle.checked || !budgetToggle.checked;

    document.getElementById("recordLunch").onclick =
        function() {

            saveMeal(food, "午餐");
            popup.hidden = true;

        };

    document.getElementById("recordDinner").onclick =
        function() {

            saveMeal(food, "晚餐");
            popup.hidden = true;

        };
        document.getElementById("recordBreakfast").onclick =
    function() {

        saveMeal(food, "早餐");
        popup.hidden = true;

    };

document.getElementById("recordNight").onclick =
    function() {

        saveMeal(food, "消夜");
        popup.hidden = true;

    };

    document.getElementById("recordCancel").onclick =
        function() {

            popup.hidden = true;

        };

}
// 28. 顯示餐點及店家資訊

function showFoodInfo(food) {

    const list = document.getElementById("restaurantList");
    list.innerHTML = "";

    const shops = [...(restaurantData[food] || [])];

    shops.sort((a, b) =>
      (a.walkMinutes ?? Infinity) -
      (b.walkMinutes ?? Infinity)
    );

    shops.forEach(shop => {
        const card = document.createElement("div");
        card.className = "restaurant-card";

        card.innerHTML = `
            <h4>${shop.name}</h4>

            ${shop.walkMinutes != null ?
                `<p>🚶 步行 ${shop.walkMinutes} 分鐘</p>` : ""}

            ${shop.address ?
                `<p>📍 ${shop.address}</p>` : ""}

            ${shop.dish ?
                `<p>🍽️ 推薦：${shop.dish}</p>` : ""}

            ${shop.price ?
                `<p>💰 ${shop.price}</p>` : ""}

            ${shop.review ?
                `<p>💬 ${shop.review}</p>` : ""}

            <a href="${shop.map}" target="_blank">
                📍 Google Maps
            </a>
        `;

        list.appendChild(card);
    });

    document.getElementById("foodInfo").hidden = false;

    document.getElementById("foodInfoTitle").textContent =
        "🍽️ " + food;

    const mapQuery = encodeURIComponent(
        "中原大學附近 " + food
    );

    const menuQuery = encodeURIComponent(
        "中原大學 " + food + " 菜單 價格"
    );

    document.getElementById("mapButton").onclick =
        function() {
            window.open(
                "https://www.google.com/maps/search/?api=1&query=" + mapQuery,
                "_blank"
            );
        };

    document.getElementById("menuButton").onclick =
        function() {
            window.open(
                "https://www.google.com/search?q=" + menuQuery,
                "_blank"
            );
        };
}

console.log("店家資料庫載入成功", restaurantData);
// 29. 自動搭配今日三餐

function planDailyMeals() {

    const breakfastFoods = food_menu["早餐類"];

    const mainFoods = meal_categories["午餐晚餐類"]
        .flatMap(category => food_menu[category]);

    dailyMeals.slice(0, 3).forEach((meal, index) => {

        if (meal.purchased) return;

        const foods = index === 0 ?
            breakfastFoods : mainFoods;

        meal.food = random_choice(foods);
        meal.price = 0;
    });

    renderMealCards();
    updateBudget();

    robot_react("😋", "主人！今天的三餐幫你搭配好囉！");
}

document.getElementById("planButton").onclick = planDailyMeals;
// 30. 更換單一餐點

function changeMeal(index) {

    const meal = dailyMeals[index];

    if (meal.purchased) return;

    let foods;

    if (meal.name === "早餐") {
        foods = food_menu["早餐類"];
    } else if (meal.name === "消夜") {
        foods = food_menu["消夜類"];
    } else {
        foods = meal_categories["午餐晚餐類"]
            .flatMap(category => food_menu[category]);
    }

    const availableFoods = foods.filter(food =>
        !dailyMeals.some(other => other.food === food)
    );

    if (availableFoods.length === 0) return;

    meal.food = random_choice(availableFoods);
    meal.price = 0;

    renderMealCards();
    updateBudget();
    showFoodInfo(meal.food);

    robot_react("😆", "主人！幫你換成" + meal.food + "囉！");
}
// 32. 定時吃飯提醒

const lastReminder = {};

function checkMealTime() {

    if (!document.getElementById("reminderToggle").checked)
        return;

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    const meals = [
        ["早餐", "breakfastTime"],
        ["午餐", "lunchTime"],
        ["晚餐", "dinnerTime"]
    ];

    meals.forEach(([meal, id]) => {

        const time = document.getElementById(id).value;
        const key = now.toDateString() + " " + time;

        if (currentTime === time &&
            lastReminder[meal] !== key) {

            lastReminder[meal] = key;

            robot_react(
                "😋",
                "主人！" + meal + "時間到囉！記得吃飯！"
            );

            alert("🔔 " + meal + "時間到囉！");
        }
    });
}

setInterval(checkMealTime, 1000);
// 隱藏彩蛋
const easterEggButton = document.getElementById("easterEggButton");
const easterEggPopup = document.getElementById("easterEggPopup");
const easterEggVideo = document.getElementById("easterEggVideo");
const closeEasterEgg = document.getElementById("closeEasterEgg");

// 開啟彩蛋
easterEggButton.addEventListener("click", function () {

    easterEggPopup.hidden = false;

    easterEggVideo.src =
        "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

});

// 關閉彩蛋
closeEasterEgg.addEventListener("click", function () {

    easterEggPopup.hidden = true;

    easterEggVideo.src = "about:blank";

});
// 第二個彩蛋：劉德華解凍
const snowEggButton = document.getElementById("snowEggButton");
const snowEggPopup = document.getElementById("snowEggPopup");
const snowEggVideo = document.getElementById("snowEggVideo");
const closeSnowEgg = document.getElementById("closeSnowEgg");

// 點擊雪花
snowEggButton.addEventListener("click", function () {
    snowEggPopup.hidden = false;

    snowEggVideo.currentTime = 0;

    snowEggVideo.play().catch(function () {
        console.log("請手動點擊播放");
    });
});

// 關閉彩蛋
closeSnowEgg.addEventListener("click", function () {
    snowEggPopup.hidden = true;

    snowEggVideo.pause();

    snowEggVideo.currentTime = 0;
});
// 第三個彩蛋
const musicEggButton = document.getElementById("musicEggButton");
const musicEggPopup = document.getElementById("musicEggPopup");
const musicEggVideo = document.getElementById("musicEggVideo");
const closeMusicEgg = document.getElementById("closeMusicEgg");

// 點擊音符
musicEggButton.addEventListener("click", function () {
    musicEggPopup.hidden = false;

    musicEggVideo.currentTime = 0;

    musicEggVideo.play().catch(function () {
        console.log("請手動點擊播放");
    });
});

// 關閉彩蛋
closeMusicEgg.addEventListener("click", function () {
    musicEggPopup.hidden = true;

    musicEggVideo.pause();

    musicEggVideo.currentTime = 0;
});
