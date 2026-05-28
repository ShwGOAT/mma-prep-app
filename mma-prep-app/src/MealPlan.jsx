import { useState } from "react";

// ~2200 cal / day on training days, ~1900 on rest days
// ~175-185g protein, ~180-200g carbs, ~55-65g fat

const NUTRITION_TARGETS = {
  training: { cal: 2200, protein: 180, carbs: 195, fat: 60 },
  rest: { cal: 1900, protein: 175, carbs: 155, fat: 58 },
};

const WEEKLY_THEMES = [
  { week: "1–2", theme: "Foundation", color: "#4ade80", note: "Simple, repeatable meals. Build the habit, not the complexity." },
  { week: "3–4", theme: "Variety", color: "#60a5fa", note: "Introduce more variety. Same structure, new flavors." },
  { week: "5–6", theme: "Optimize", color: "#f59e0b", note: "Leaner, tighter. Push the deficit a bit more as fitness rises." },
  { week: "7–8", theme: "Peak Fuel", color: "#f87171", note: "Slightly more carbs pre-workout as training intensity peaks. Keep fat low." },
];

const MEALS = {
  breakfast: [
    {
      name: "Power Oats",
      phase: [1, 2],
      cal: 480, protein: 38, carbs: 52, fat: 10,
      time: "10 min",
      ingredients: ["¾ cup rolled oats", "1 scoop whey protein (vanilla or unflavored)", "1 tbsp peanut butter", "½ banana, sliced", "Cinnamon, pinch of salt"],
      steps: ["Cook oats with water or unsweetened almond milk on stovetop 5 min.", "Stir in protein powder off heat.", "Top with PB, banana, cinnamon."],
      note: "Make overnight oats version by mixing everything cold the night before — zero morning effort."
    },
    {
      name: "Egg & Turkey Scramble",
      phase: [1, 2, 3, 4],
      cal: 430, protein: 42, carbs: 28, fat: 14,
      time: "12 min",
      ingredients: ["3 whole eggs + 2 egg whites", "3 oz lean ground turkey (pre-cooked)", "½ cup black beans (canned, rinsed)", "Handful spinach", "Salsa, cumin, garlic powder"],
      steps: ["Warm turkey in pan with spray oil.", "Add eggs, scramble together.", "Add beans and spinach last 60 sec.", "Season with cumin and garlic powder. Top with salsa."],
      note: "Cook a batch of turkey Sunday and use all week."
    },
    {
      name: "Greek Yogurt Bowl",
      phase: [2, 3],
      cal: 410, protein: 40, carbs: 44, fat: 8,
      time: "3 min",
      ingredients: ["1.5 cups non-fat Greek yogurt", "½ cup blueberries or mixed berries", "¼ cup granola (low sugar)", "1 tbsp honey", "1 scoop collagen or protein powder (optional)"],
      steps: ["Layer yogurt, berries, granola.", "Drizzle honey.", "Mix in protein if using."],
      note: "No cooking. Ideal for tired mornings or travel days."
    },
    {
      name: "High-Protein Pancakes",
      phase: [3, 4],
      cal: 460, protein: 44, carbs: 48, fat: 10,
      time: "15 min",
      ingredients: ["½ cup oat flour (blend oats)", "1 scoop protein powder", "2 eggs", "½ cup cottage cheese", "½ tsp baking powder", "Splash of almond milk"],
      steps: ["Blend all ingredients until smooth.", "Cook on medium pan with spray, 2–3 min per side.", "Top with berries or a little maple syrup."],
      note: "Batch cook and microwave leftovers next morning."
    },
  ],
  lunch: [
    {
      name: "Chicken Rice Bowl",
      phase: [1, 2, 3, 4],
      cal: 520, protein: 48, carbs: 54, fat: 10,
      time: "20 min",
      ingredients: ["6 oz chicken breast", "¾ cup white or brown rice (dry)", "½ cup frozen broccoli or mixed veg", "Low-sodium soy sauce, garlic, ginger", "Sesame seeds (optional)"],
      steps: ["Season chicken with garlic, ginger, salt. Cook in pan 6–7 min per side.", "Cook rice on stovetop.", "Microwave frozen veg.", "Combine. Drizzle soy sauce."],
      note: "The anchor meal of the whole plan. Reliable, cheap, effective."
    },
    {
      name: "Turkey Taco Bowl",
      phase: [1, 2, 3, 4],
      cal: 490, protein: 44, carbs: 46, fat: 12,
      time: "15 min",
      ingredients: ["5 oz lean ground turkey", "½ cup brown rice", "¼ cup black beans (canned)", "Salsa, cumin, chili powder, garlic powder", "Shredded lettuce, lime"],
      steps: ["Brown turkey with spices.", "Layer over rice with beans.", "Top with salsa, lettuce, squeeze of lime."],
      note: "Make a double batch of turkey for easy meal prep."
    },
    {
      name: "Tuna Wrap",
      phase: [1, 3],
      cal: 430, protein: 45, carbs: 38, fat: 9,
      time: "5 min",
      ingredients: ["2 cans albacore tuna in water", "1 large whole wheat tortilla", "1 tbsp light mayo or Greek yogurt", "Mustard, celery salt, pepper", "Spinach, tomato, red onion"],
      steps: ["Mix tuna with mayo, mustard, seasoning.", "Load into tortilla with greens.", "Wrap and eat."],
      note: "Zero cooking. Stock 6–8 cans at a time."
    },
    {
      name: "Beef & Veggie Stir Fry",
      phase: [2, 4],
      cal: 530, protein: 46, carbs: 48, fat: 14,
      time: "20 min",
      ingredients: ["5 oz 90% lean ground beef or sirloin strips", "1 cup frozen stir fry vegetables", "¾ cup white rice", "Low-sodium soy sauce, oyster sauce, garlic", "Chili flakes"],
      steps: ["Cook rice. Sear beef on high heat.", "Add frozen veg, cook 4–5 min.", "Add sauces and garlic last 2 min.", "Serve over rice."],
      note: "High heat = fast cook. Don't overcook the veg."
    },
    {
      name: "Lemon Herb Chicken & Potatoes",
      phase: [3, 4],
      cal: 510, protein: 46, carbs: 50, fat: 11,
      time: "30 min",
      ingredients: ["6 oz chicken breast", "2 medium Yukon gold potatoes, cubed", "Lemon juice, olive oil spray, rosemary, garlic", "Side salad or frozen green beans"],
      steps: ["Microwave potatoes 5 min to par-cook.", "Season chicken. Sear in pan 6 min per side.", "Remove chicken. Add potatoes to same pan, crisp 8 min.", "Rest chicken, slice, serve with potatoes and veg."],
      note: "One pan. Potatoes absorb the chicken drippings — very good."
    },
  ],
  dinner: [
    {
      name: "Sheet Pan Salmon & Veg",
      phase: [1, 2, 3, 4],
      cal: 500, protein: 44, carbs: 32, fat: 18,
      time: "25 min",
      ingredients: ["6 oz salmon fillet", "1 cup broccoli florets", "1 cup cherry tomatoes", "Lemon, olive oil spray, garlic powder, paprika", "Side of ½ cup quinoa or brown rice"],
      steps: ["Line pan with foil. Preheat oven to 400°F.", "Season salmon and veg. Lay on pan.", "Roast 18–20 min until salmon flakes.", "Serve with grain side."],
      note: "If no oven, pan-sear salmon 4 min per side and microwave veg."
    },
    {
      name: "Ground Turkey Chili",
      phase: [1, 2],
      cal: 480, protein: 46, carbs: 44, fat: 10,
      time: "25 min",
      ingredients: ["5 oz lean ground turkey", "1 can kidney or black beans", "1 can diced tomatoes", "½ cup chicken broth", "Chili powder, cumin, garlic powder, onion powder"],
      steps: ["Brown turkey in pot.", "Add all remaining ingredients.", "Simmer 15–20 min.", "Serve as is or over ½ cup rice."],
      note: "Make a big pot Sunday — lasts 4 days in the fridge."
    },
    {
      name: "Chicken Stir Fry Noodles",
      phase: [2, 3],
      cal: 510, protein: 45, carbs: 52, fat: 10,
      time: "20 min",
      ingredients: ["6 oz chicken breast, sliced thin", "2 oz soba or rice noodles", "1 cup frozen stir fry veg", "Soy sauce, sesame oil (small), garlic, ginger", "Green onion"],
      steps: ["Cook noodles per package. Drain.", "Sear chicken strips on high heat 4–5 min.", "Add veg and noodles, toss with sauces.", "Garnish with green onion."],
      note: "Soba noodles have more protein than white pasta."
    },
    {
      name: "Lean Beef Tacos",
      phase: [1, 3, 4],
      cal: 490, protein: 43, carbs: 42, fat: 14,
      time: "15 min",
      ingredients: ["5 oz 90% lean ground beef", "Corn tortillas (3 small)", "Taco seasoning (packet or homemade)", "Shredded cabbage, salsa, lime", "Low-fat shredded cheese (small amount)"],
      steps: ["Brown beef with seasoning.", "Warm tortillas on stovetop directly on flame 30 sec.", "Build tacos. Keep it simple."],
      note: "Street-style corn tortillas have fewer calories than flour."
    },
    {
      name: "Baked Chicken Thighs & Rice",
      phase: [2, 4],
      cal: 520, protein: 47, carbs: 46, fat: 14,
      time: "35 min",
      ingredients: ["2 bone-in skinless chicken thighs", "¾ cup white rice", "Garlic powder, smoked paprika, onion powder, salt", "Side of frozen broccoli or green beans"],
      steps: ["Season thighs generously. Bake at 425°F for 30–35 min.", "Cook rice on stovetop.", "Microwave veg.", "Serve together."],
      note: "Thighs are more forgiving than breast — hard to overcook."
    },
    {
      name: "Egg Fried Rice",
      phase: [1, 3],
      cal: 450, protein: 38, carbs: 48, fat: 12,
      time: "15 min",
      ingredients: ["3 whole eggs + 2 whites", "1 cup cooked leftover rice (cold rice works best)", "½ cup frozen peas and carrots", "Soy sauce, sesame oil, garlic", "Green onion"],
      steps: ["Scramble eggs in hot pan, set aside.", "Fry cold rice in same pan until slightly crispy.", "Add veg and eggs back in.", "Soy sauce + small drop of sesame oil to finish."],
      note: "Cold leftover rice is the secret — never use fresh rice for this."
    },
  ],
  snacks: [
    {
      name: "Cottage Cheese + Fruit",
      cal: 180, protein: 22, carbs: 16, fat: 3,
      detail: "1 cup low-fat cottage cheese + ½ cup pineapple or berries. Zero prep."
    },
    {
      name: "Protein Shake",
      cal: 160, protein: 28, carbs: 8, fat: 3,
      detail: "1 scoop whey + water or unsweetened almond milk. Post-workout non-negotiable."
    },
    {
      name: "Hard Boiled Eggs + Apple",
      cal: 200, protein: 18, carbs: 22, fat: 8,
      detail: "Batch cook 6 eggs on Sunday. Grab 2 + a piece of fruit. Dead simple."
    },
    {
      name: "Rice Cakes + PB",
      cal: 190, protein: 6, carbs: 28, fat: 8,
      detail: "3 rice cakes + 1 tbsp peanut butter. Good pre-workout carb source."
    },
    {
      name: "Tuna + Crackers",
      cal: 210, protein: 26, carbs: 16, fat: 4,
      detail: "1 can tuna + whole grain crackers. No cooking. High protein, portable."
    },
    {
      name: "Edamame",
      cal: 160, protein: 16, carbs: 12, fat: 5,
      detail: "1 cup frozen edamame, microwaved 3 min with sea salt. Underrated snack."
    },
  ],
};

const WEEKLY_PLAN = [
  // Week 1-2: Foundation
  {
    weeks: "1–2",
    days: [
      { day: "Monday", breakfast: 1, lunch: 0, dinner: 0, snacks: [1, 0] },
      { day: "Tuesday", breakfast: 0, lunch: 2, dinner: 5, snacks: [0, 2] },
      { day: "Wednesday", breakfast: 1, lunch: 0, dinner: 1, snacks: [2, 4] },
      { day: "Thursday", breakfast: 0, lunch: 1, dinner: 3, snacks: [0, 1] },
      { day: "Friday", breakfast: 1, lunch: 2, dinner: 0, snacks: [1, 3] },
      { day: "Saturday", breakfast: 0, lunch: 0, dinner: 1, snacks: [2, 0] },
      { day: "Sunday", breakfast: 2, lunch: 1, dinner: 3, snacks: [4, 2] },
    ]
  },
  {
    weeks: "3–4",
    days: [
      { day: "Monday", breakfast: 2, lunch: 3, dinner: 2, snacks: [0, 5] },
      { day: "Tuesday", breakfast: 0, lunch: 1, dinner: 4, snacks: [1, 2] },
      { day: "Wednesday", breakfast: 1, lunch: 4, dinner: 0, snacks: [3, 0] },
      { day: "Thursday", breakfast: 2, lunch: 1, dinner: 5, snacks: [0, 4] },
      { day: "Friday", breakfast: 0, lunch: 3, dinner: 2, snacks: [1, 5] },
      { day: "Saturday", breakfast: 3, lunch: 1, dinner: 3, snacks: [2, 0] },
      { day: "Sunday", breakfast: 0, lunch: 2, dinner: 0, snacks: [4, 1] },
    ]
  },
  {
    weeks: "5–6",
    days: [
      { day: "Monday", breakfast: 1, lunch: 4, dinner: 2, snacks: [0, 1] },
      { day: "Tuesday", breakfast: 2, lunch: 1, dinner: 0, snacks: [5, 3] },
      { day: "Wednesday", breakfast: 0, lunch: 3, dinner: 4, snacks: [0, 2] },
      { day: "Thursday", breakfast: 3, lunch: 4, dinner: 5, snacks: [1, 0] },
      { day: "Friday", breakfast: 1, lunch: 1, dinner: 2, snacks: [4, 5] },
      { day: "Saturday", breakfast: 0, lunch: 2, dinner: 3, snacks: [0, 1] },
      { day: "Sunday", breakfast: 2, lunch: 0, dinner: 0, snacks: [2, 4] },
    ]
  },
  {
    weeks: "7–8",
    days: [
      { day: "Monday", breakfast: 3, lunch: 0, dinner: 4, snacks: [0, 3] },
      { day: "Tuesday", breakfast: 0, lunch: 4, dinner: 2, snacks: [1, 5] },
      { day: "Wednesday", breakfast: 1, lunch: 1, dinner: 0, snacks: [3, 0] },
      { day: "Thursday", breakfast: 3, lunch: 3, dinner: 5, snacks: [0, 1] },
      { day: "Friday", breakfast: 0, lunch: 4, dinner: 4, snacks: [5, 2] },
      { day: "Saturday", breakfast: 2, lunch: 0, dinner: 2, snacks: [0, 4] },
      { day: "Sunday", breakfast: 1, lunch: 2, dinner: 3, snacks: [1, 0] },
    ]
  },
];

const GROCERY_STAPLES = [
  { cat: "Proteins", items: ["Chicken breasts (bulk)", "Lean ground turkey", "90% lean ground beef", "Canned tuna (albacore)", "Salmon fillets (fresh or frozen)", "Eggs (2 dozen)", "Whey protein powder", "Non-fat Greek yogurt", "Cottage cheese (low-fat)"] },
  { cat: "Carbs & Grains", items: ["White rice (large bag)", "Brown rice", "Rolled oats", "Whole wheat tortillas", "Corn tortillas", "Soba noodles", "Quinoa", "Rice cakes", "Whole grain crackers"] },
  { cat: "Vegetables", items: ["Frozen broccoli (2 bags)", "Frozen stir fry veg mix", "Frozen peas & carrots", "Frozen edamame", "Baby spinach", "Cherry tomatoes", "Shredded cabbage", "Green onions"] },
  { cat: "Canned / Pantry", items: ["Black beans (4 cans)", "Kidney beans (2 cans)", "Diced tomatoes (2 cans)", "Chicken broth (low sodium)", "Low-sodium soy sauce", "Salsa (jar)", "Peanut butter"] },
  { cat: "Fruit", items: ["Bananas", "Blueberries / mixed berries (fresh or frozen)", "Apples", "Lemons / limes"] },
  { cat: "Seasonings", items: ["Garlic powder", "Onion powder", "Cumin", "Chili powder", "Smoked paprika", "Cinnamon", "Taco seasoning"] },
];

const PREP_GUIDE = [
  { task: "Cook a big batch of rice", time: "20 min", detail: "Use 3 cups dry. Portioned in 4–5 containers. Lasts 5 days." },
  { task: "Brown 1 lb ground turkey", time: "10 min", detail: "Season with cumin + garlic. Use in bowls, tacos, scrambles all week." },
  { task: "Bake 4–6 chicken breasts", time: "25 min", detail: "400°F, 22–25 min. Slice and store. Grab from fridge all week." },
  { task: "Hard boil 6 eggs", time: "12 min", detail: "Boil then ice bath. Keep in shell in fridge until needed." },
  { task: "Portion snacks", time: "5 min", detail: "Set out rice cakes, measure PB. Makes grab-and-go instant." },
  { task: "Wash and dry greens", time: "5 min", detail: "Spinach and any fresh veg. Stays fresh longer when dry." },
];

export default function MealPlan() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [activeWeek, setActiveWeek] = useState(0);
  const [mealCategory, setMealCategory] = useState("breakfast");

  const MEAL_MAP = { breakfast: MEALS.breakfast, lunch: MEALS.lunch, dinner: MEALS.dinner };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f0e8",
      fontFamily: "'Playfair Display', Georgia, serif",
      color: "#1a1a1a",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Source+Sans+3:wght@300;400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #c9b99a; }
        .tab { cursor: pointer; transition: all 0.2s; }
        .tab:hover { opacity: 0.75; }
        .card { transition: transform 0.15s, box-shadow 0.15s; cursor: pointer; }
        .card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
        .pill { cursor: pointer; transition: all 0.15s; }
        .pill:hover { opacity: 0.8; }
        .macro-bar { border-radius: 2px; transition: width 0.4s ease; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "#1a1a1a",
        padding: "28px 20px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.015) 20px, rgba(255,255,255,0.015) 21px)",
        }} />
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.25em", color: "#8a7a5a", fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, marginBottom: 6 }}>
            8-WEEK MMA PREP · NUTRITION SYSTEM
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#f5f0e8", lineHeight: 1, marginBottom: 4 }}>
            The Fat Loss<br />Performance Kitchen
          </div>
          <div style={{ fontSize: 13, color: "#6b5d42", fontFamily: "'Source Sans 3', sans-serif", marginBottom: 20, paddingBottom: 2 }}>
            ~2,200 cal training days · ~1,900 cal rest days · ~180g protein daily
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #2a2a2a" }}>
            {[["overview", "Overview"], ["meals", "Meals"], ["weekly", "Weekly Plan"], ["grocery", "Grocery"], ["prep", "Meal Prep"]].map(([id, label]) => (
              <button key={id} className="tab" onClick={() => setActiveTab(id)} style={{
                padding: "10px 14px",
                background: "transparent",
                color: activeTab === id ? "#c9b99a" : "#5a4a32",
                border: "none",
                borderBottom: activeTab === id ? "2px solid #c9b99a" : "2px solid transparent",
                fontSize: 11,
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.08em",
                cursor: "pointer",
              }}>{label.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 700, margin: "0 auto", padding: "24px 16px 60px" }}>

        {/* ═══ OVERVIEW ═══ */}
        {activeTab === "overview" && (
          <div>
            {/* Macro targets */}
            <div style={{ background: "#fff", borderRadius: 12, padding: "20px", marginBottom: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: "#1a1a1a" }}>Daily Targets</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Training Days", data: NUTRITION_TARGETS.training, color: "#4ade80" },
                  { label: "Rest Days", data: NUTRITION_TARGETS.rest, color: "#94a3b8" },
                ].map(({ label, data, color }) => (
                  <div key={label} style={{ background: "#f9f6f0", borderRadius: 8, padding: "14px" }}>
                    <div style={{ fontSize: 10, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, letterSpacing: "0.12em", color: "#8a7a5a", marginBottom: 10 }}>{label.toUpperCase()}</div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#1a1a1a", marginBottom: 8 }}>{data.cal}<span style={{ fontSize: 12, fontWeight: 400, color: "#8a7a5a" }}> cal</span></div>
                    {[["Protein", data.protein, "g", "#c2410c"], ["Carbs", data.carbs, "g", "#1d4ed8"], ["Fat", data.fat, "g", "#a16207"]].map(([n, v, u, c]) => (
                      <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                        <div style={{ width: 52, fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32" }}>{n}</div>
                        <div style={{ flex: 1, height: 4, background: "#e5ddd0", borderRadius: 2, overflow: "hidden" }}>
                          <div className="macro-bar" style={{ height: "100%", width: `${Math.min((v / 200) * 100, 100)}%`, background: c }} />
                        </div>
                        <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, color: "#1a1a1a", width: 36, textAlign: "right" }}>{v}{u}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Phase themes */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Phase Nutrition Strategy</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {WEEKLY_THEMES.map((t, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", display: "flex", gap: 14, alignItems: "flex-start", boxShadow: "0 1px 6px rgba(0,0,0,0.05)", borderLeft: `4px solid ${t.color}` }}>
                    <div style={{ minWidth: 60 }}>
                      <div style={{ fontSize: 9, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, letterSpacing: "0.12em", color: "#8a7a5a" }}>WK {t.week}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: t.color }}>{t.theme}</div>
                    </div>
                    <div style={{ fontSize: 13, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", lineHeight: 1.5, paddingTop: 2 }}>{t.note}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core principles */}
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "20px", color: "#f5f0e8" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: "#c9b99a" }}>The Non-Negotiables</div>
              {[
                ["Protein first, always", "Every meal starts with a protein source. This protects muscle while you lose fat."],
                ["Post-workout shake within 30 min", "Especially after hard conditioning days. Your muscles are primed to absorb it."],
                ["Don't skip breakfast", "You're training hard every morning. You need fuel. Even the 3-minute yogurt bowl counts."],
                ["Prep on Sunday", "30 minutes of Sunday prep = stress-free eating Mon–Thu. See the Meal Prep tab."],
                ["Eat less on rest days", "No big training = no big carbs. Dial back carbs by ~40g on Saturday/Sunday."],
              ].map(([title, detail], i) => (
                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: i < 4 ? "1px solid #2a2a2a" : "none" }}>
                  <div style={{ color: "#c9b99a", fontSize: 16, marginTop: 1, flexShrink: 0 }}>→</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{title}</div>
                    <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", lineHeight: 1.5 }}>{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ MEALS ═══ */}
        {activeTab === "meals" && (
          <div>
            {/* Category selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {["breakfast", "lunch", "dinner", "snacks"].map(cat => (
                <button key={cat} className="pill" onClick={() => { setMealCategory(cat); setSelectedMeal(null); }} style={{
                  padding: "8px 14px",
                  background: mealCategory === cat ? "#1a1a1a" : "#fff",
                  color: mealCategory === cat ? "#f5f0e8" : "#5a4a32",
                  border: "1px solid",
                  borderColor: mealCategory === cat ? "#1a1a1a" : "#e5ddd0",
                  borderRadius: 20,
                  fontSize: 11,
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}>{cat}</button>
              ))}
            </div>

            {mealCategory === "snacks" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {MEALS.snacks.map((s, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "16px", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{s.name}</div>
                      <div style={{ fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", textAlign: "right" }}>
                        <span style={{ fontWeight: 600, color: "#1a1a1a" }}>{s.cal}</span> cal · <span style={{ color: "#c2410c", fontWeight: 600 }}>{s.protein}g</span> protein
                      </div>
                    </div>
                    <div style={{ fontSize: 13, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", lineHeight: 1.5 }}>{s.detail}</div>
                  </div>
                ))}
              </div>
            ) : selectedMeal !== null ? (
              <div>
                <button className="pill" onClick={() => setSelectedMeal(null)} style={{
                  background: "none", border: "none", color: "#8a7a5a", fontSize: 12,
                  fontFamily: "'Source Sans 3', sans-serif", cursor: "pointer", marginBottom: 14,
                  display: "flex", alignItems: "center", gap: 4,
                }}>← Back to {mealCategory}</button>

                {(() => {
                  const meal = MEAL_MAP[mealCategory][selectedMeal];
                  return (
                    <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
                      <div style={{ background: "#1a1a1a", padding: "20px" }}>
                        <div style={{ fontSize: 10, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, letterSpacing: "0.15em", color: "#8a7a5a", marginBottom: 4 }}>
                          {mealCategory.toUpperCase()} · {meal.time}
                        </div>
                        <div style={{ fontSize: 22, fontWeight: 900, color: "#f5f0e8", marginBottom: 12 }}>{meal.name}</div>
                        <div style={{ display: "flex", gap: 16 }}>
                          {[["cal", meal.cal, "#c9b99a"], ["protein", `${meal.protein}g`, "#f87171"], ["carbs", `${meal.carbs}g`, "#60a5fa"], ["fat", `${meal.fat}g`, "#fbbf24"]].map(([l, v, c]) => (
                            <div key={l}>
                              <div style={{ fontSize: 16, fontWeight: 700, color: c }}>{v}</div>
                              <div style={{ fontSize: 9, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", letterSpacing: "0.1em" }}>{l.toUpperCase()}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={{ padding: "18px" }}>
                        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#8a7a5a", fontFamily: "'Source Sans 3', sans-serif", marginBottom: 10 }}>INGREDIENTS</div>
                        {meal.ingredients.map((ing, i) => (
                          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, fontFamily: "'Source Sans 3', sans-serif", color: "#2a2a2a", alignItems: "flex-start" }}>
                            <span style={{ color: "#c9b99a", marginTop: 1 }}>·</span> {ing}
                          </div>
                        ))}
                        <div style={{ height: 1, background: "#e5ddd0", margin: "14px 0" }} />
                        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#8a7a5a", fontFamily: "'Source Sans 3', sans-serif", marginBottom: 10 }}>METHOD</div>
                        {meal.steps.map((step, i) => (
                          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                            <div style={{ minWidth: 20, height: 20, background: "#1a1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#c9b99a", fontFamily: "'Source Sans 3', sans-serif", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                            <div style={{ fontSize: 13, fontFamily: "'Source Sans 3', sans-serif", color: "#2a2a2a", lineHeight: 1.5 }}>{step}</div>
                          </div>
                        ))}
                        {meal.note && (
                          <div style={{ marginTop: 14, padding: "12px", background: "#f9f6f0", borderRadius: 8, fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", lineHeight: 1.5, borderLeft: "3px solid #c9b99a" }}>
                            <strong style={{ color: "#5a4a32" }}>Note: </strong>{meal.note}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {MEAL_MAP[mealCategory].map((meal, i) => (
                  <div key={i} className="card" onClick={() => setSelectedMeal(i)} style={{
                    background: "#fff", borderRadius: 10, padding: "16px",
                    boxShadow: "0 1px 6px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{meal.name}</div>
                      <div style={{ fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a" }}>
                        {meal.time} · {meal.ingredients?.length} ingredients
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 18, fontWeight: 900 }}>{meal.cal}</div>
                      <div style={{ fontSize: 10, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", letterSpacing: "0.08em" }}>CAL</div>
                      <div style={{ fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#c2410c", fontWeight: 600, marginTop: 2 }}>{meal.protein}g protein</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ═══ WEEKLY PLAN ═══ */}
        {activeTab === "weekly" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              {WEEKLY_PLAN.map((w, i) => (
                <button key={i} className="pill" onClick={() => setActiveWeek(i)} style={{
                  padding: "8px 16px",
                  background: activeWeek === i ? "#1a1a1a" : "#fff",
                  color: activeWeek === i ? "#f5f0e8" : "#5a4a32",
                  border: `1px solid ${activeWeek === i ? "#1a1a1a" : "#e5ddd0"}`,
                  borderRadius: 20, fontSize: 11, fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 600, letterSpacing: "0.06em", cursor: "pointer",
                }}>WEEKS {w.weeks}</button>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 10, padding: "14px", marginBottom: 16, borderLeft: `4px solid ${WEEKLY_THEMES[activeWeek].color}`, boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: WEEKLY_THEMES[activeWeek].color, marginBottom: 4 }}>{WEEKLY_THEMES[activeWeek].theme}</div>
              <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", lineHeight: 1.5 }}>{WEEKLY_THEMES[activeWeek].note}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {WEEKLY_PLAN[activeWeek].days.map((day, di) => {
                const b = MEALS.breakfast[day.breakfast];
                const l = MEALS.lunch[day.lunch];
                const d = MEALS.dinner[day.dinner];
                const s1 = MEALS.snacks[day.snacks[0]];
                const s2 = MEALS.snacks[day.snacks[1]];
                const totalCal = b.cal + l.cal + d.cal + s1.cal + s2.cal;
                const totalProtein = b.protein + l.protein + d.protein + s1.protein + s2.protein;
                return (
                  <div key={di} style={{ background: "#fff", borderRadius: 10, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
                    <div style={{ background: "#f9f6f0", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e5ddd0" }}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{day.day}</div>
                      <div style={{ fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a" }}>
                        <span style={{ fontWeight: 600, color: "#1a1a1a" }}>{totalCal}</span> cal · <span style={{ color: "#c2410c", fontWeight: 600 }}>{totalProtein}g</span> protein
                      </div>
                    </div>
                    <div style={{ padding: "10px 14px" }}>
                      {[["🌅 Breakfast", b.name], ["☀️ Lunch", l.name], ["🌙 Dinner", d.name], ["⚡ Snack 1", s1.name], ["⚡ Snack 2", s2.name]].map(([label, name]) => (
                        <div key={label} style={{ display: "flex", gap: 8, marginBottom: 5, alignItems: "flex-start" }}>
                          <div style={{ minWidth: 90, fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a" }}>{label}</div>
                          <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#2a2a2a", lineHeight: 1.4 }}>{name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ GROCERY ═══ */}
        {activeTab === "grocery" && (
          <div>
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px", marginBottom: 20, color: "#f5f0e8" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#c9b99a", marginBottom: 6 }}>Weekly Shop Strategy</div>
              <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", lineHeight: 1.6 }}>
                Buy proteins and produce weekly. Stock pantry staples in bulk on Day 1. Frozen veg and canned goods last all 8 weeks — buy big once.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {GROCERY_STAPLES.map((cat, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 10, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
                  <div style={{ background: "#f9f6f0", padding: "10px 16px", borderBottom: "1px solid #e5ddd0" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32" }}>{cat.cat.toUpperCase()}</div>
                  </div>
                  <div style={{ padding: "10px 16px", display: "flex", flexWrap: "wrap", gap: "6px 12px" }}>
                    {cat.items.map((item, j) => (
                      <div key={j} style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#2a2a2a", display: "flex", alignItems: "center", gap: 5 }}>
                        <span style={{ color: "#c9b99a", fontSize: 10 }}>◆</span> {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ MEAL PREP ═══ */}
        {activeTab === "prep" && (
          <div>
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px", marginBottom: 20, color: "#f5f0e8" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#c9b99a", marginBottom: 6 }}>Sunday Prep Session — ~45 min total</div>
              <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", lineHeight: 1.6 }}>
                This is the whole game. If you prep Sunday, you eat well Mon–Thu without thinking. After Thursday, quick shop and repeat. 45 minutes of effort buys you 4 days of automatic good eating.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {PREP_GUIDE.map((item, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "16px", boxShadow: "0 1px 6px rgba(0,0,0,0.05)", display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 44, textAlign: "center" }}>
                    <div style={{ width: 36, height: 36, background: "#1a1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9b99a", fontWeight: 900, fontSize: 14, margin: "0 auto" }}>{i + 1}</div>
                    <div style={{ fontSize: 10, fontFamily: "'Source Sans 3', sans-serif", color: "#8a7a5a", marginTop: 4 }}>{item.time}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{item.task}</div>
                    <div style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", lineHeight: 1.5 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, background: "#f9f6f0", borderRadius: 10, padding: "16px", border: "1px solid #e5ddd0" }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Containers You Need</div>
              {["5–6 medium meal prep containers (rice + protein portions)", "Small containers for snack portions", "A big pot for chili and grains", "Sheet pan or baking dish"].map((item, i) => (
                <div key={i} style={{ fontSize: 12, fontFamily: "'Source Sans 3', sans-serif", color: "#5a4a32", marginBottom: 5, display: "flex", gap: 8 }}>
                  <span style={{ color: "#c9b99a" }}>·</span> {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
