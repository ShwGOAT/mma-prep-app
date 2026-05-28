import { useState, useEffect, useRef } from "react";

const WORKOUTS = {
  conditioning: {
    id: "conditioning",
    label: "Beach Conditioning",
    tagline: "Sand. Lungs. Legs. Repeat.",
    duration: "45–55 min",
    difficulty: "Brutal",
    icon: "🏖️",
    accent: "#ff6b35",
    secondary: "#ffd166",
    intro: "Sand is a force multiplier — it makes every movement harder, demands more from your stabilizers, and turns a normal sprint into a war. This is pure conditioning work. No equipment needed.",
    tips: [
      "Dry sand = harder, more resistance. Wet packed sand = better for sprints.",
      "Go barefoot when safe — builds foot strength and proprioception.",
      "Hydrate aggressively. Sun + sand + effort = fast dehydration.",
      "Use the water line as your marker for sprints.",
    ],
    sections: [
      {
        name: "Warm-Up",
        duration: "8 min",
        color: "#ffd166",
        exercises: [
          { name: "Barefoot Jog (waterline)", sets: "1", detail: "3 min easy jog along the waterline. Let the sand wake up your feet and ankles.", rest: "" },
          { name: "High Knees", sets: "2 × 20m", detail: "Drive knees to hip height. Arms pumping hard. Sand makes this a full-body effort.", rest: "Walk back" },
          { name: "Butt Kicks", sets: "2 × 20m", detail: "Heels to glutes, fast turnover. Focus on staying light on the sand.", rest: "Walk back" },
          { name: "Lateral Shuffles", sets: "2 × 20m each direction", detail: "Stay low. Quick feet. Don't cross your feet.", rest: "Walk back" },
          { name: "World's Greatest Stretch", sets: "5 each side", detail: "Lunge, hand inside foot, rotate top arm to sky. Hold 2 sec at top.", rest: "" },
        ]
      },
      {
        name: "Block 1 — Sand Sprints",
        duration: "12 min",
        color: "#ff6b35",
        exercises: [
          { name: "Dry Sand Sprint", sets: "6 × 30m", detail: "Full effort — explode from standing start. Dry sand turns this into a resistance sprint. Rest is the walk back.", rest: "Walk back (~45 sec)" },
          { name: "Acceleration Sprint", sets: "4 × 50m", detail: "Build from 50% to 100% over the distance. Control → power → top speed.", rest: "90 sec walk" },
          { name: "Backpedal Sprint Combo", sets: "4 reps", detail: "Backpedal 15m, plant and sprint forward 30m. Pivoting on sand is brutal and specific to fighting footwork.", rest: "Walk back + 30 sec" },
        ]
      },
      {
        name: "Block 2 — Sand Circuit",
        duration: "15 min",
        color: "#ff6b35",
        exercises: [
          { name: "Sand Burpees", sets: "4 × 10", detail: "Drop to sand, chest down, explode up. The sand gives on every push-up — extra core and shoulder demand.", rest: "45 sec between sets" },
          { name: "Broad Jumps", sets: "4 × 8", detail: "Two-foot explosive jump as far as possible. Land soft, absorb into a squat. Sand = perfect landing surface.", rest: "Walk back" },
          { name: "Bear Crawl", sets: "4 × 20m", detail: "Hands and feet, hips low, fast. Sand makes your hands work overtime for stability.", rest: "30 sec" },
          { name: "Tuck Jumps", sets: "3 × 10", detail: "Jump and pull knees to chest. This is pure power + cardio. Brutal on soft sand.", rest: "60 sec" },
        ]
      },
      {
        name: "Block 3 — Hill Work (if available)",
        duration: "8 min",
        color: "#e63946",
        exercises: [
          { name: "Dune Sprint (or incline sprint)", sets: "6 × up", detail: "If you have a dune or hill: sprint up, walk down. If flat beach: sprint 40m in deep dry sand at 90%.", rest: "Walk down / 60 sec" },
          { name: "Lateral Dune Shuffle", sets: "4 × up", detail: "Shuffle sideways up the incline. Glutes and adductors on fire.", rest: "Walk down" },
        ]
      },
      {
        name: "Finisher",
        duration: "5 min",
        color: "#e63946",
        exercises: [
          { name: "100m Waterline Sprint", sets: "1 all-out", detail: "One final max-effort sprint along the waterline. Everything you have left.", rest: "" },
          { name: "Ocean Walk / Cool-Down", sets: "3 min", detail: "Walk into the surf, let the cold water hit your legs. Best recovery tool on the beach.", rest: "" },
        ]
      },
      {
        name: "Cool-Down",
        duration: "5 min",
        color: "#ffd166",
        exercises: [
          { name: "Forward Fold", sets: "60 sec", detail: "Feet hip-width, soft knees. Hang and breathe.", rest: "" },
          { name: "Hip Flexor Stretch", sets: "30 sec each side", detail: "Half-kneeling in the sand — perfect soft surface for kneeling stretches.", rest: "" },
          { name: "Seated Hamstring Stretch", sets: "45 sec each side", detail: "Sit in the sand, one leg extended. Reach toward your foot.", rest: "" },
          { name: "Deep Squat Hold", sets: "60 sec", detail: "Use the incline of the beach if needed for ankle support.", rest: "" },
        ]
      },
    ]
  },
  boxing: {
    id: "boxing",
    label: "Beach Boxing & MMA",
    tagline: "Footwork. Combos. Cardio. Sand.",
    duration: "40–50 min",
    difficulty: "Hard",
    icon: "🥊",
    accent: "#06b6d4",
    secondary: "#a78bfa",
    intro: "The beach gives you space, a natural timer (waves), and unstable ground that forces real footwork. This is shadow boxing, movement drills, and MMA-specific conditioning. No bag, no gloves needed — just space.",
    tips: [
      "Use the waterline as your boundary for footwork drills.",
      "Shadow box into the wind for resistance — works your endurance differently.",
      "Sand footwork is harder than gym — your conditioning will transfer directly.",
      "Count waves as a mental reset between rounds.",
    ],
    sections: [
      {
        name: "Warm-Up",
        duration: "8 min",
        color: "#a78bfa",
        exercises: [
          { name: "Jog + Shadow", sets: "3 min", detail: "Easy jog with loose shadow boxing. Jab-cross here and there. Just waking up.", rest: "" },
          { name: "Jump Rope (invisible)", sets: "2 min", detail: "No rope needed — just the motion. Focus on light feet, consistent rhythm. This is real.", rest: "" },
          { name: "Neck & Shoulder Mobility", sets: "90 sec", detail: "Neck circles, shoulder rolls, arm swings across body. Fight-specific warm-up.", rest: "" },
          { name: "Footwork Patterns", sets: "90 sec", detail: "In-out, left-right, pivot, angle. Just move your feet in fighting stance. Get the feel of the sand.", rest: "" },
        ]
      },
      {
        name: "Block 1 — Shadow Boxing Rounds",
        duration: "15 min",
        color: "#06b6d4",
        exercises: [
          { name: "Round 1 — Jab-Cross Only", sets: "3 min / 1 min rest", detail: "Only jab and cross. Focus entirely on: shoulder rotation, hip turn, weight transfer, chin down. Slow is fine. Form over speed.", rest: "1 min walk" },
          { name: "Round 2 — Add the Hook", sets: "3 min / 1 min rest", detail: "Jab-cross-hook. Left hook: elbow at 90°, pivot the foot, rotate the hip. Right hook same. Don't arm-swing — turn your body.", rest: "1 min walk" },
          { name: "Round 3 — Full Combos", sets: "3 min / 1 min rest", detail: "1-2-3-2 (jab-cross-hook-cross). 1-2-3-4 (jab-cross-hook-body cross). Add head movement between combos — slip left, slip right, roll under.", rest: "1 min walk" },
          { name: "Round 4 — Pressure Round", sets: "3 min / 1 min rest", detail: "Move forward the whole round. Cut angles, throw combos, don't back up. This is how you learn to be the aggressor.", rest: "1 min walk" },
        ]
      },
      {
        name: "Block 2 — MMA Movement Drills",
        duration: "10 min",
        color: "#06b6d4",
        exercises: [
          { name: "Sprawl Practice", sets: "4 × 10 reps", detail: "From fighting stance: shoot hips back and down hard, sprawl flat, post on hands, pop up immediately to stance. Sand makes the sprawl landing real.", rest: "30 sec" },
          { name: "Level Change + Shoot", sets: "4 × 8 reps", detail: "Drop your level (bend knees, lower stance), shoot forward like a takedown, drive through. No partner — just the motion. Plant foot, drive knee.", rest: "30 sec" },
          { name: "Footwork Box Drill", sets: "4 rounds × 60 sec", detail: "Imagine a 2m box. Move: forward, left, back, right — always in stance. Then reverse. Then add combos on each wall. This is real footwork training.", rest: "30 sec" },
          { name: "Slip & Counter", sets: "3 × 60 sec", detail: "Imagine a jab coming: slip left (outside), counter cross. Reset. Slip right (inside), counter hook. The slip is a shoulder dip + head movement, not just leaning.", rest: "20 sec" },
        ]
      },
      {
        name: "Block 3 — Conditioning Rounds",
        duration: "10 min",
        color: "#0891b2",
        exercises: [
          { name: "Combo + Sprint", sets: "6 reps", detail: "Throw a 4-punch combo hard, then immediately sprint 20m. Walk back. This simulates the burst + chase / cut-off movement in fighting.", rest: "Walk back" },
          { name: "Shadow Box Burpees", sets: "3 × 8", detail: "Throw a combo (4+ punches), drop to burpee, explode up and come straight back to fighting stance. No pause. This wrecks you in the best way.", rest: "45 sec" },
          { name: "Lateral Sprint + Combo", sets: "6 reps each side", detail: "Sprint 15m laterally (shuffle), plant, throw 3-punch combo, shuffle back. Repeat other direction. Builds the side-to-side explosion of real fighting.", rest: "20 sec" },
        ]
      },
      {
        name: "Final Round",
        duration: "3 min",
        color: "#e63946",
        exercises: [
          { name: "Championship Round", sets: "3 min all-out", detail: "Full 3-minute round. Everything you've worked on: footwork, combos, slips, level changes, sprawls. Move the whole time. This is your fight round — treat it that way.", rest: "" },
        ]
      },
      {
        name: "Cool-Down",
        duration: "5 min",
        color: "#a78bfa",
        exercises: [
          { name: "Slow Shadow + Breath", sets: "90 sec", detail: "Super slow, relaxed shadow boxing. Focus only on your breathing. Slow it down deliberately.", rest: "" },
          { name: "Shoulder & Chest Stretch", sets: "60 sec", detail: "Clasp hands behind back, open chest to sky. Salt air fills your lungs.", rest: "" },
          { name: "Hip Flexor + Thoracic Opener", sets: "45 sec each side", detail: "Half-kneeling in the sand, rotate top arm to sky. You've earned this.", rest: "" },
          { name: "Ocean Stand", sets: "60 sec", detail: "Stand in the surf. Cold water on your feet and shins. Breathe. You just put in real work.", rest: "" },
        ]
      },
    ]
  }
};

function WorkoutCard({ workout, isActive, onSelect }) {
  return (
    <div onClick={onSelect} style={{
      flex: 1, cursor: "pointer", borderRadius: 16, overflow: "hidden",
      border: `2px solid ${isActive ? workout.accent : "transparent"}`,
      background: isActive ? `${workout.accent}15` : "#0f1a24",
      transition: "all 0.2s",
      padding: "18px 16px",
    }}>
      <div style={{ fontSize: 28, marginBottom: 8 }}>{workout.icon}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: isActive ? workout.accent : "#94a3b8", marginBottom: 4, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>{workout.label}</div>
      <div style={{ fontSize: 11, color: "#4a6080", fontFamily: "'Space Mono', monospace" }}>{workout.duration}</div>
      <div style={{ marginTop: 8, fontSize: 10, color: isActive ? workout.accent : "#2a4060", fontFamily: "'Space Mono', monospace", letterSpacing: "0.06em" }}>{workout.difficulty.toUpperCase()}</div>
    </div>
  );
}

export default function BeachWorkout() {
  const [activeWorkout, setActiveWorkout] = useState("conditioning");
  const [expandedSection, setExpandedSection] = useState(0);
  const [activeExercise, setActiveExercise] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);

  const workout = WORKOUTS[activeWorkout];
  const accent = workout.accent;

  useEffect(() => {
    setExpandedSection(0);
    setActiveExercise(null);
    stopTimer();
  }, [activeWorkout]);

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [timerRunning]);

  const stopTimer = () => { clearInterval(intervalRef.current); setTimerRunning(false); setElapsed(0); };
  const toggleTimer = () => setTimerRunning(r => !r);
  const resetTimer = () => { clearInterval(intervalRef.current); setTimerRunning(false); setElapsed(0); };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  // Wave animation keyframes via style tag
  return (
    <div style={{
      minHeight: "100vh",
      background: "#060f18",
      fontFamily: "'Space Mono', monospace",
      color: "#e2e8f0",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #1a3040; }
        
        @keyframes wave1 {
          0%,100% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(-20px) scaleY(0.8); }
        }
        @keyframes wave2 {
          0%,100% { transform: translateX(-10px) scaleY(0.9); }
          50% { transform: translateX(15px) scaleY(1.1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .section-row { cursor: pointer; transition: background 0.15s; }
        .section-row:hover { background: rgba(255,255,255,0.03); }
        .ex-item { cursor: pointer; transition: all 0.15s; }
        .ex-item:hover { background: rgba(255,255,255,0.04) !important; }
        .workout-card { transition: all 0.2s; }
        .workout-card:hover { transform: translateY(-2px); }
        .timer-pulse { animation: pulse 1s ease-in-out infinite; }
      `}</style>

      {/* Hero / Header */}
      <div style={{ position: "relative", background: "linear-gradient(180deg, #0a1f30 0%, #060f18 100%)", paddingBottom: 0, overflow: "hidden" }}>
        {/* Animated wave lines */}
        <svg style={{ position: "absolute", bottom: 0, left: 0, width: "100%", opacity: 0.15 }} height="60" viewBox="0 0 800 60" preserveAspectRatio="none">
          <path style={{ animation: "wave1 4s ease-in-out infinite" }} d="M0 40 Q200 10 400 40 Q600 70 800 40 L800 60 L0 60Z" fill={accent} />
          <path style={{ animation: "wave2 3s ease-in-out infinite" }} d="M0 48 Q200 28 400 48 Q600 68 800 48 L800 60 L0 60Z" fill={workout.secondary} opacity="0.5" />
        </svg>

        <div style={{ maxWidth: 680, margin: "0 auto", padding: "28px 16px 32px", position: "relative" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.3em", color: "#2a5070", fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>
            LA BEACH // WORKOUT SYSTEM
          </div>
          <div style={{
            fontSize: 42, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em",
            lineHeight: 1, marginBottom: 8,
            background: `linear-gradient(135deg, ${accent}, ${workout.secondary})`,
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
          }}>
            BEACH<br />FIGHTER
          </div>
          <div style={{ fontSize: 12, color: "#4a8090", fontFamily: "'Space Mono', monospace", marginBottom: 24 }}>
            {workout.tagline}
          </div>

          {/* Workout selector */}
          <div style={{ display: "flex", gap: 12 }}>
            {Object.values(WORKOUTS).map(w => (
              <div key={w.id} className="workout-card" onClick={() => setActiveWorkout(w.id)} style={{
                flex: 1, cursor: "pointer", borderRadius: 14, overflow: "hidden",
                border: `2px solid ${activeWorkout === w.id ? w.accent : "#0f2030"}`,
                background: activeWorkout === w.id ? `${w.accent}12` : "#0a1825",
                transition: "all 0.2s", padding: "16px 14px",
              }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{w.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.06em", color: activeWorkout === w.id ? w.accent : "#4a6080", marginBottom: 2 }}>{w.label}</div>
                <div style={{ fontSize: 10, color: "#2a4050" }}>{w.duration}</div>
                <div style={{ marginTop: 6, fontSize: 9, letterSpacing: "0.1em", color: activeWorkout === w.id ? w.accent : "#1a3040" }}>{w.difficulty.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 80px" }}>

        {/* Workout intro */}
        <div style={{ background: "#0a1825", borderRadius: 12, padding: "16px", marginBottom: 20, borderLeft: `3px solid ${accent}` }}>
          <div style={{ fontSize: 12, color: "#7a9ab0", lineHeight: 1.7, marginBottom: 12 }}>{workout.intro}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {workout.tips.map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span style={{ color: accent, fontSize: 10, marginTop: 3, flexShrink: 0 }}>◆</span>
                <span style={{ fontSize: 11, color: "#5a7a90", lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stopwatch */}
        <div style={{ background: "#0a1825", borderRadius: 12, padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", border: `1px solid #0f2030` }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#2a5070", marginBottom: 4 }}>WORKOUT TIMER</div>
            <div className={timerRunning ? "timer-pulse" : ""} style={{ fontSize: 32, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.06em", color: timerRunning ? accent : "#4a6080" }}>
              {formatTime(elapsed)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={toggleTimer} style={{
              padding: "10px 20px", background: timerRunning ? "#1a3040" : accent,
              color: timerRunning ? "#e2e8f0" : "#060f18", border: "none", borderRadius: 8,
              fontSize: 11, fontFamily: "'Space Mono', monospace", fontWeight: 700, cursor: "pointer",
              transition: "all 0.15s",
            }}>{timerRunning ? "PAUSE" : elapsed > 0 ? "RESUME" : "START"}</button>
            {elapsed > 0 && (
              <button onClick={resetTimer} style={{
                padding: "10px 14px", background: "#0f2030", color: "#4a6080",
                border: "none", borderRadius: 8, fontSize: 11, fontFamily: "'Space Mono', monospace",
                cursor: "pointer", transition: "all 0.15s",
              }}>RESET</button>
            )}
          </div>
        </div>

        {/* Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {workout.sections.map((section, si) => {
            const isOpen = expandedSection === si;
            return (
              <div key={si} style={{ background: "#0a1825", borderRadius: 12, overflow: "hidden", border: `1px solid ${isOpen ? section.color + "33" : "#0f2030"}` }}>
                {/* Section header */}
                <div className="section-row" onClick={() => setExpandedSection(isOpen ? -1 : si)} style={{
                  padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderLeft: `4px solid ${section.color}`,
                  background: isOpen ? `${section.color}08` : "transparent",
                }}>
                  <div>
                    <div style={{ fontSize: 14, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.06em", color: isOpen ? section.color : "#94a3b8", marginBottom: 2 }}>{section.name}</div>
                    <div style={{ fontSize: 10, color: "#2a5070" }}>{section.duration} · {section.exercises.length} exercises</div>
                  </div>
                  <div style={{ color: isOpen ? section.color : "#2a5070", fontSize: 14, transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "none" }}>▶</div>
                </div>

                {/* Exercises */}
                {isOpen && (
                  <div>
                    {section.exercises.map((ex, ei) => {
                      const isActive = activeExercise?.name === ex.name;
                      return (
                        <div key={ei} className="ex-item" onClick={() => setActiveExercise(isActive ? null : ex)} style={{
                          padding: "14px 16px", borderTop: "1px solid #0d1e2c",
                          background: isActive ? `${section.color}10` : "transparent",
                          borderLeft: isActive ? `4px solid ${section.color}` : "4px solid transparent",
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? "#fff" : "#c0d0e0", marginBottom: 4, fontFamily: "'Space Mono', monospace" }}>{ex.name}</div>
                              <div style={{ fontSize: 10, color: section.color, marginBottom: 6, letterSpacing: "0.06em" }}>{ex.sets}</div>
                              {isActive && (
                                <div style={{ fontSize: 11, color: "#5a8090", lineHeight: 1.65, marginTop: 4 }}>
                                  {ex.detail}
                                  {ex.rest && <div style={{ marginTop: 6, color: "#2a5070", fontSize: 10 }}>Rest: {ex.rest}</div>}
                                </div>
                              )}
                            </div>
                            <div style={{ color: isActive ? section.color : "#1a3040", fontSize: 12, flexShrink: 0, marginTop: 2 }}>{isActive ? "▲" : "▼"}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div style={{ marginTop: 20, padding: "14px 16px", background: "#0a1825", borderRadius: 10, border: "1px solid #0f2030", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "#2a5070", lineHeight: 1.7 }}>
            No equipment. No gym. Just you, the sand, and the Pacific.<br />
            <span style={{ color: accent }}>This is the work.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
