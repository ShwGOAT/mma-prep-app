import { useState } from "react";

const PHASES = [
  { id: 1, weeks: "1–3", label: "Base Rebuild", color: "#4ade80", desc: "Reset work capacity. Reawaken the engine without burning out." },
  { id: 2, weeks: "4–6", label: "Build the Engine", color: "#f59e0b", desc: "Intensity goes up. Rest shrinks. Conditioning takes center stage." },
  { id: 3, weeks: "7–8", label: "Sharpen", color: "#f87171", desc: "Reduce volume, peak intensity. Arrive ready, not wrecked." },
];

const MORNING_ROUTINE = {
  label: "Morning Routine (Before Work)",
  duration: "20–25 min",
  note: "Do this every day including rest days. It sets your nervous system, builds daily habits, and primes your body.",
  phases: {
    1: [
      { time: "5 min", activity: "Jump rope", detail: "Easy rhythm, both feet. Just wake up the body." },
      { time: "5 min", activity: "Joint mobility flow", detail: "Neck circles, shoulder rolls, hip circles, ankle rotations. Head to toe." },
      { time: "5 min", activity: "Bodyweight activation", detail: "10 glute bridges, 10 dead bugs, 10 band pull-aparts (or arm circles)." },
      { time: "5 min", activity: "Shadow boxing", detail: "Loose and easy. Jab-cross, move your feet. No intensity — just movement." },
    ],
    2: [
      { time: "5 min", activity: "Jump rope", detail: "Mix in some single-leg and crossovers. More rhythm." },
      { time: "5 min", activity: "Joint mobility flow", detail: "Add thoracic rotations and deep squat holds." },
      { time: "5 min", activity: "Sprawl practice", detail: "10 sprawls slow and controlled. From standing, shoot legs back, hip to floor, pop up." },
      { time: "5 min", activity: "Shadow boxing", detail: "Add combos: jab-cross-hook, jab-cross-body. Still relaxed, focus on form." },
      { time: "5 min", activity: "Breathwork", detail: "Box breathing: 4 sec in, 4 hold, 4 out, 4 hold. 5 rounds. Teaches CO2 tolerance." },
    ],
    3: [
      { time: "5 min", activity: "Jump rope", detail: "30 sec fast / 30 sec easy x5. Short morning intensity." },
      { time: "5 min", activity: "Mobility + sprawls", detail: "Full flow + 10 explosive sprawls." },
      { time: "10 min", activity: "Shadow boxing rounds", detail: "2x 3-min rounds, 1 min rest. Move with purpose. Visualize an opponent." },
      { time: "5 min", activity: "Breathwork", detail: "Box breathing, 5 rounds. Lock in recovery mechanics." },
    ],
  },
};

const FULL_PROGRAM = {
  1: {
    label: "Phase 1 — Weeks 1–3",
    days: {
      Monday: {
        type: "strength",
        label: "Full Body Strength A",
        duration: "55–65 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope", "Arm circles, hip mobility, leg swings"] },
          { name: "Main Lifts (3x8, 60–90 sec rest)", items: ["Barbell Back Squat", "Barbell Romanian Deadlift", "Dumbbell Bench Press", "Barbell Bent-Over Row"] },
          { name: "Accessory (3x12)", items: ["Dumbbell Lunges", "Cable or Band Face Pulls", "Plank — 3x45 sec"] },
          { name: "Finisher", items: ["3 rounds: 10 burpees + 20 jump rope"] },
        ],
      },
      Tuesday: {
        type: "cardio",
        label: "Cardio / Conditioning",
        duration: "40 min",
        blocks: [
          { name: "Warm-up", items: ["5 min easy jump rope"] },
          { name: "Jump Rope Intervals (10 rounds)", items: ["30 sec fast / 90 sec easy", "Both feet, then alternate single leg"] },
          { name: "Bike or Rower (if available)", items: ["15 min easy, zone 2 effort (conversational pace)"] },
          { name: "Cool-down", items: ["5 min stretch: hip flexors, hamstrings, thoracic spine"] },
        ],
      },
      Wednesday: {
        type: "run",
        label: "Steady-State Run",
        duration: "30–35 min",
        blocks: [
          { name: "Outside Run", items: ["Easy conversational pace the whole time", "Do NOT push the pace — this is aerobic base building", "Focus on breathing through your nose as much as possible"] },
          { name: "Post-run", items: ["5 min walk cool-down", "Hip flexor and calf stretch"] },
        ],
      },
      Thursday: {
        type: "strength",
        label: "Full Body Strength B",
        duration: "55–65 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope", "Band activation: pull-aparts, clamshells"] },
          { name: "Main Lifts (3x8, 60–90 sec rest)", items: ["Trap Bar Deadlift (or conventional)", "Dumbbell Incline Press", "Pull-Ups or Lat Pulldown (3x8)", "Dumbbell Shoulder Press"] },
          { name: "Accessory (3x12)", items: ["KB or DB Goblet Squat", "Single-Arm DB Row", "Ab Wheel or Hanging Knee Raises x15"] },
          { name: "Finisher", items: ["3 rounds: 10 sprawls + 15 mountain climbers + 10 squat jumps"] },
        ],
      },
      Friday: {
        type: "cardio",
        label: "HIIT Conditioning",
        duration: "40 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope"] },
          { name: "Circuit — 3 Rounds (40 on / 20 off)", items: ["Burpees", "Jumping Lunges", "Mountain Climbers", "Sprawls", "Shadow Boxing (hard)"] },
          { name: "Rest 2 min between rounds", items: [] },
          { name: "Cool-down", items: ["5 min walk", "Full body stretch"] },
        ],
      },
      Saturday: {
        type: "active",
        label: "Active Recovery",
        duration: "20–30 min",
        blocks: [
          { name: "Optional light activity", items: ["30 min walk", "Light stretching or yoga", "Foam rolling — focus on quads, hip flexors, thoracic spine"] },
        ],
      },
      Sunday: {
        type: "rest",
        label: "Full Rest",
        duration: "",
        blocks: [{ name: "Rest, eat well, sleep", items: ["Hydrate. Let your body absorb the week's work."] }],
      },
    },
  },
  2: {
    label: "Phase 2 — Weeks 4–6",
    days: {
      Monday: {
        type: "strength",
        label: "Full Body Strength A — Supersets",
        duration: "60 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope + sprawls"] },
          { name: "Superset 1 — 4x8 (45 sec rest)", items: ["A: Barbell Back Squat", "B: Pull-Ups"] },
          { name: "Superset 2 — 4x10 (45 sec rest)", items: ["A: Dumbbell RDL", "B: Dumbbell Bench Press"] },
          { name: "Superset 3 — 3x12 (30 sec rest)", items: ["A: Goblet Squat", "B: Band Face Pulls"] },
          { name: "Finisher — 4 rounds", items: ["10 burpees + 15 jump squats + 10 sprawls", "Rest 60 sec between rounds"] },
        ],
      },
      Tuesday: {
        type: "cardio",
        label: "Rounds Conditioning",
        duration: "45 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope"] },
          { name: "Rounds — 5x (40 on / 20 off per exercise)", items: ["Shadow Boxing", "Burpees", "Jumping Lunges", "Sprawl to Push-Up", "Mountain Climbers"] },
          { name: "Rest 90 sec between full rounds", items: [] },
          { name: "Cool-down", items: ["5 min stretch"] },
        ],
      },
      Wednesday: {
        type: "run",
        label: "Fartlek Run",
        duration: "35–40 min",
        blocks: [
          { name: "Run Structure", items: ["10 min easy warm-up", "20 min fartlek: every 3–4 min, surge hard for 45–60 sec, then ease back", "5 min easy cool-down"] },
          { name: "Note", items: ["Fartlek = unstructured surges. React to landmarks (next lamppost, top of the hill). This mimics fight pace changes."] },
        ],
      },
      Thursday: {
        type: "strength",
        label: "Full Body Strength B — Supersets",
        duration: "60 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope + hip mobility"] },
          { name: "Superset 1 — 4x8 (45 sec rest)", items: ["A: Trap Bar Deadlift", "B: Dumbbell Shoulder Press"] },
          { name: "Superset 2 — 4x10 (45 sec rest)", items: ["A: Single-Leg DB RDL", "B: Single-Arm DB Row"] },
          { name: "Superset 3 — 3x12 (30 sec rest)", items: ["A: Dumbbell Incline Press", "B: Cable Row or Band Row"] },
          { name: "Finisher — 3 rounds", items: ["15 ab wheel / hanging knee raises + 10 explosive sprawls + 10 box jumps", "Rest 90 sec"] },
        ],
      },
      Friday: {
        type: "cardio",
        label: "Heavy Conditioning",
        duration: "45 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope"] },
          { name: "Block 1 — Jump Rope (10 rounds)", items: ["40 sec fast / 20 sec rest"] },
          { name: "Block 2 — Bag or Shadow Circuit (4 rounds)", items: ["5 min hard output, 1 min rest", "Mix: boxing combos, knees, footwork, level changes"] },
          { name: "Cool-down", items: ["5 min easy walk + stretch"] },
        ],
      },
      Saturday: {
        type: "active",
        label: "Active Recovery",
        duration: "20–30 min",
        blocks: [
          { name: "Optional", items: ["Light walk or easy bike", "Foam roll + stretch", "Focus on recovering well — week 4–6 is demanding"] },
        ],
      },
      Sunday: {
        type: "rest",
        label: "Full Rest",
        duration: "",
        blocks: [{ name: "Rest day", items: ["Sleep, hydrate, eat well."] }],
      },
    },
  },
  3: {
    label: "Phase 3 — Weeks 7–8",
    days: {
      Monday: {
        type: "strength",
        label: "Maintenance Strength",
        duration: "50 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope + sprawls"] },
          { name: "Main Lifts — 3x6 (keep it crisp, not maximal)", items: ["Barbell Squat", "Deadlift", "Bench Press", "Pull-Ups"] },
          { name: "Note", items: ["Moderate weight. You're maintaining, not building. Save energy for conditioning."] },
        ],
      },
      Tuesday: {
        type: "cardio",
        label: "Fight Rounds",
        duration: "45 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope"] },
          { name: "5x 3-Minute Rounds (1 min rest)", items: ["Each round: shadow box + burpees + sprawls + mountain climbers", "Go as hard as you can sustain the full 3 min", "This IS the workout — simulate a real fight pace"] },
          { name: "Cool-down", items: ["5 min walk + full stretch"] },
        ],
      },
      Wednesday: {
        type: "run",
        label: "Steady + Surge Run",
        duration: "35 min",
        blocks: [
          { name: "Run", items: ["10 min easy", "15 min at a pace that's uncomfortable but sustainable", "10 min easy cool-down"] },
        ],
      },
      Thursday: {
        type: "strength",
        label: "Maintenance Strength",
        duration: "50 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope + mobility"] },
          { name: "Main Lifts — 3x6", items: ["Trap Bar Deadlift", "Incline DB Press", "DB Shoulder Press", "Single-Arm DB Row"] },
          { name: "Finisher", items: ["2 rounds: 10 sprawls + 10 box jumps + 20 jump rope (hard 30 sec)"] },
        ],
      },
      Friday: {
        type: "cardio",
        label: "Fight Rounds — Peak",
        duration: "50 min",
        blocks: [
          { name: "Warm-up", items: ["5 min jump rope"] },
          { name: "6x 3-Minute Rounds (1 min rest)", items: ["Full effort each round", "Rotate: shadow boxing, bag work, sprawl drills, bodyweight circuit", "Treat each round like it's the last one — then recover and go again"] },
          { name: "Cool-down", items: ["Full stretch, breathwork"] },
        ],
      },
      Saturday: {
        type: "active",
        label: "Active Recovery",
        duration: "20 min",
        blocks: [
          { name: "Easy movement", items: ["Light walk, foam roll, breathwork"] },
        ],
      },
      Sunday: {
        type: "rest",
        label: "Full Rest",
        duration: "",
        blocks: [{ name: "Rest day", items: ["You've earned it."] }],
      },
    },
  },
};

const TYPE_COLORS = {
  strength: { bg: "#1e3a5f", accent: "#60a5fa", label: "STRENGTH" },
  cardio: { bg: "#3b1f00", accent: "#f59e0b", label: "CONDITIONING" },
  run: { bg: "#1a3320", accent: "#4ade80", label: "CARDIO / RUN" },
  active: { bg: "#2d1f3d", accent: "#a78bfa", label: "ACTIVE RECOVERY" },
  rest: { bg: "#1c1c1c", accent: "#6b7280", label: "REST" },
};

export default function MMAProgram() {
  const [activePhase, setActivePhase] = useState(1);
  const [activeDay, setActiveDay] = useState("Monday");
  const [view, setView] = useState("program"); // 'program' | 'morning'
  const [morningPhase, setMorningPhase] = useState(1);

  const days = Object.keys(FULL_PROGRAM[activePhase].days);
  const dayData = FULL_PROGRAM[activePhase].days[activeDay];
  const typeStyle = TYPE_COLORS[dayData?.type] || TYPE_COLORS.rest;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e5e5e5",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Barlow+Condensed:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .tab-btn { transition: all 0.2s; cursor: pointer; border: none; }
        .tab-btn:hover { opacity: 0.85; }
        .day-pill { transition: all 0.15s; cursor: pointer; border: 1px solid transparent; }
        .day-pill:hover { border-color: #444; }
        .phase-card { transition: all 0.2s; cursor: pointer; }
        .phase-card:hover { transform: translateY(-2px); }
        .block-item { transition: background 0.15s; }
        .block-item:hover { background: rgba(255,255,255,0.04); }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #111 0%, #0a0a0a 100%)",
        borderBottom: "1px solid #1f1f1f",
        padding: "24px 20px 20px",
      }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#666", marginBottom: 6, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
            8-WEEK MMA PREP PROGRAM
          </div>
          <div style={{ fontSize: 28, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1, color: "#fff", marginBottom: 16 }}>
            CONDITIONING CAMP
          </div>

          {/* View Toggle */}
          <div style={{ display: "flex", gap: 8 }}>
            {[["program", "FULL PROGRAM"], ["morning", "MORNING ROUTINE"]].map(([v, l]) => (
              <button key={v} className="tab-btn" onClick={() => setView(v)} style={{
                padding: "8px 16px",
                background: view === v ? "#fff" : "transparent",
                color: view === v ? "#000" : "#666",
                fontSize: 11,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.1em",
                borderRadius: 4,
                border: view === v ? "none" : "1px solid #2a2a2a",
              }}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 60px" }}>

        {/* ═══════════ MORNING ROUTINE ═══════════ */}
        {view === "morning" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6, padding: "14px 16px", background: "#111", borderRadius: 8, borderLeft: "3px solid #4ade80" }}>
                <span style={{ color: "#4ade80", fontWeight: 600 }}>Every day, including rest days.</span>{" "}
                {MORNING_ROUTINE.note}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {[1, 2, 3].map(p => (
                <button key={p} className="tab-btn" onClick={() => setMorningPhase(p)} style={{
                  flex: 1,
                  padding: "10px 8px",
                  background: morningPhase === p ? PHASES[p - 1].color : "#111",
                  color: morningPhase === p ? "#000" : "#666",
                  fontSize: 10,
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  borderRadius: 6,
                  border: morningPhase === p ? "none" : "1px solid #1f1f1f",
                  textAlign: "center",
                }}>
                  PHASE {p}<br />
                  <span style={{ fontWeight: 400, fontSize: 9 }}>WKS {PHASES[p - 1].weeks}</span>
                </button>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ fontSize: 18, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: "#fff" }}>
                PHASE {morningPhase} — MORNING
              </div>
              <div style={{ fontSize: 11, color: "#666", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.08em" }}>
                · {MORNING_ROUTINE.duration}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {MORNING_ROUTINE.phases[morningPhase].map((item, i) => (
                <div key={i} className="block-item" style={{
                  background: "#111",
                  borderRadius: 8,
                  padding: "14px 16px",
                  border: "1px solid #1a1a1a",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}>
                  <div style={{
                    minWidth: 42,
                    fontSize: 10,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    color: PHASES[morningPhase - 1].color,
                    letterSpacing: "0.05em",
                    paddingTop: 2,
                  }}>{item.time}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#fff", marginBottom: 4 }}>{item.activity}</div>
                    <div style={{ fontSize: 12, color: "#888", lineHeight: 1.5 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════ FULL PROGRAM ═══════════ */}
        {view === "program" && (
          <div>
            {/* Phase selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {PHASES.map(p => (
                <button key={p.id} className="phase-card tab-btn" onClick={() => { setActivePhase(p.id); setActiveDay("Monday"); }} style={{
                  flex: 1,
                  padding: "12px 10px",
                  background: activePhase === p.id ? p.color : "#111",
                  color: activePhase === p.id ? "#000" : "#555",
                  borderRadius: 8,
                  border: activePhase === p.id ? "none" : "1px solid #1f1f1f",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textAlign: "center",
                  lineHeight: 1.4,
                }}>
                  PHASE {p.id}<br />
                  <span style={{ fontSize: 10, fontWeight: 400 }}>WKS {p.weeks}</span>
                </button>
              ))}
            </div>

            {/* Phase description */}
            <div style={{
              padding: "12px 14px",
              background: "#111",
              borderRadius: 8,
              borderLeft: `3px solid ${PHASES[activePhase - 1].color}`,
              marginBottom: 20,
              fontSize: 12,
              color: "#aaa",
              lineHeight: 1.6,
            }}>
              <span style={{ color: PHASES[activePhase - 1].color, fontWeight: 600 }}>{PHASES[activePhase - 1].label} · </span>
              {PHASES[activePhase - 1].desc}
            </div>

            {/* Day pills */}
            <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
              {days.map(day => {
                const d = FULL_PROGRAM[activePhase].days[day];
                const ts = TYPE_COLORS[d.type];
                const isActive = activeDay === day;
                return (
                  <button key={day} className="day-pill tab-btn" onClick={() => setActiveDay(day)} style={{
                    padding: "7px 12px",
                    background: isActive ? ts.accent : "#111",
                    color: isActive ? "#000" : "#666",
                    borderRadius: 20,
                    fontSize: 11,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    border: isActive ? "none" : "1px solid #1f1f1f",
                  }}>{day.slice(0, 3).toUpperCase()}</button>
                );
              })}
            </div>

            {/* Day detail */}
            {dayData && (
              <div>
                <div style={{
                  background: typeStyle.bg,
                  borderRadius: "10px 10px 0 0",
                  padding: "16px 18px",
                  borderTop: `3px solid ${typeStyle.accent}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 10, letterSpacing: "0.15em", color: typeStyle.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, marginBottom: 4 }}>
                        {typeStyle.label}
                      </div>
                      <div style={{ fontSize: 20, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, color: "#fff", letterSpacing: "0.02em" }}>
                        {dayData.label}
                      </div>
                    </div>
                    {dayData.duration && (
                      <div style={{ fontSize: 11, color: "#888", background: "rgba(0,0,0,0.3)", padding: "4px 10px", borderRadius: 20, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em" }}>
                        {dayData.duration}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ background: "#0f0f0f", borderRadius: "0 0 10px 10px", border: "1px solid #1a1a1a", borderTop: "none", overflow: "hidden" }}>
                  {dayData.blocks.map((block, bi) => (
                    <div key={bi} style={{ borderBottom: bi < dayData.blocks.length - 1 ? "1px solid #161616" : "none" }}>
                      {block.name && (
                        <div style={{ padding: "10px 18px 6px", fontSize: 10, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.15em", color: "#555" }}>
                          {block.name}
                        </div>
                      )}
                      {block.items.map((item, ii) => (
                        item && (
                          <div key={ii} className="block-item" style={{ padding: "9px 18px 9px 28px", fontSize: 13, color: "#ccc", lineHeight: 1.5, display: "flex", alignItems: "flex-start", gap: 10 }}>
                            <span style={{ color: typeStyle.accent, fontSize: 8, marginTop: 5, flexShrink: 0 }}>◆</span>
                            {item}
                          </div>
                        )
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Daily reminder */}
            <div style={{ marginTop: 16, padding: "12px 14px", background: "#111", borderRadius: 8, border: "1px solid #1a1a1a", fontSize: 11, color: "#666", lineHeight: 1.6, textAlign: "center" }}>
              🌅 Don't forget your <span style={{ color: "#4ade80", cursor: "pointer" }} onClick={() => setView("morning")}>morning routine</span> — 20 min before work, every day.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
