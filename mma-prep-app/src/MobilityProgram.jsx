import { useState, useEffect, useRef } from "react";

const PHASES = [
  { id: 1, weeks: "1–2", label: "Awaken", color: "#7dd3c8", desc: "Gentle joint mobilization and basic range of motion. Build the daily habit." },
  { id: 2, weeks: "3–4", label: "Open", color: "#f0a868", desc: "Deeper holds, active stretching, and hip/thoracic focus for grappling prep." },
  { id: 3, weeks: "5–6", label: "Load", color: "#a78bfa", desc: "Active mobility with bodyweight loading. Strength through range of motion." },
  { id: 4, weeks: "7–8", label: "Integrate", color: "#f87171", desc: "Full-body flows that mirror fight movement patterns. Mobility meets athleticism." },
];

// Each exercise has: name, duration (sec), reps (if rep-based), cues (coaching points), targets (body areas), bilateral (if both sides)
const PROGRAM = {
  1: [
    {
      section: "Neck & Shoulders",
      color: "#7dd3c8",
      exercises: [
        { name: "Neck Circles", duration: 30, cues: ["Slow and controlled — 5 clockwise, 5 counter-clockwise", "Keep shoulders relaxed and down", "Never force range — let gravity do the work", "Breathe continuously, no holding"], targets: ["Cervical spine", "Neck extensors"] },
        { name: "Shoulder Rolls", duration: 30, cues: ["Large circles, both directions", "10 forward, 10 backward", "Squeeze blades together at the back", "Open chest fully at the top of each circle"], targets: ["Shoulders", "Upper traps", "Thoracic spine"] },
        { name: "Cross-Body Shoulder Stretch", duration: 40, bilateral: true, cues: ["Pull arm across at shoulder height", "Keep elbow below shoulder, not above", "Hold 20 sec each side", "Don't rotate the torso — keep square"], targets: ["Posterior deltoid", "Rotator cuff"] },
        { name: "Doorway or Band Chest Opener", duration: 40, cues: ["Arms at 90 degrees, elbows at shoulder height", "Step through gently or hold band behind back", "Breathe into the chest — expand fully", "Hold 40 sec, slight lean forward"], targets: ["Pec minor", "Anterior deltoid", "Chest"] },
      ]
    },
    {
      section: "Spine & Thoracic",
      color: "#7dd3c8",
      exercises: [
        { name: "Cat-Cow", duration: 40, reps: "10 slow reps", cues: ["On hands and knees, wrists under shoulders", "Exhale: round spine to ceiling (cat)", "Inhale: drop belly, lift chest and tailbone (cow)", "Move with your breath, not against it"], targets: ["Thoracic spine", "Lumbar spine", "Core"] },
        { name: "Thoracic Rotation (Thread the Needle)", duration: 50, bilateral: true, cues: ["Start on hands and knees", "Slide one arm under your body along the floor", "Let your shoulder drop toward the floor", "Hold 25 sec each side — push gently for more range"], targets: ["Thoracic spine", "Lats", "Rotators"] },
        { name: "Seated Spinal Twist", duration: 40, bilateral: true, cues: ["Sit cross-legged or with legs extended", "Tall spine — don't collapse", "Twist from mid-back, not just neck", "Hold 20 sec each side, breathe into the rotation"], targets: ["Thoracic spine", "Obliques", "Lats"] },
      ]
    },
    {
      section: "Hips & Lower Body",
      color: "#7dd3c8",
      exercises: [
        { name: "Hip Circles (Standing)", duration: 40, bilateral: true, cues: ["Hands on hips, feet shoulder-width apart", "Large slow circles — 10 each direction", "Maximize the circle size each rep", "Keep knees soft, not locked"], targets: ["Hip flexors", "Glutes", "Hip rotators"] },
        { name: "90/90 Hip Stretch", duration: 60, bilateral: true, cues: ["Sit with both knees at 90 degrees (front and back)", "Front shin parallel to body, back shin behind you", "Sit tall — resist the urge to lean back", "Hold 30 sec each side; over time, try to lower torso toward front shin"], targets: ["Hip internal/external rotators", "Piriformis", "Glutes"] },
        { name: "World's Greatest Stretch", duration: 60, bilateral: true, cues: ["From a lunge position, plant same-side hand inside foot", "Rotate top arm to ceiling, tracking with eyes", "Hold the rotation 2 sec, return", "5 reps each side — this is a full-body move"], targets: ["Hip flexors", "Thoracic spine", "Groin", "Hamstrings"] },
        { name: "Deep Squat Hold", duration: 40, cues: ["Feet slightly wider than shoulder-width, toes out 30°", "Use a door frame or wall for balance if needed", "Push knees out with elbows", "Work toward heels flat on floor — use a plate or rolled mat under heels if needed"], targets: ["Ankles", "Hip flexors", "Adductors", "Thoracic spine"] },
      ]
    },
    {
      section: "Ankles & Calves",
      color: "#7dd3c8",
      exercises: [
        { name: "Ankle Circles", duration: 30, bilateral: true, cues: ["Seated or standing on one leg", "10 circles each direction, each ankle", "Maximize range — don't just wiggle", "Point and flex fully at the extremes"], targets: ["Ankle joint", "Peroneal muscles"] },
        { name: "Calf & Achilles Stretch", duration: 40, bilateral: true, cues: ["Step one foot back into a split stance", "For gastrocnemius: keep back knee straight", "For soleus/Achilles: bend back knee slightly", "Press heel into floor — don't lift it"], targets: ["Gastrocnemius", "Soleus", "Achilles tendon"] },
      ]
    },
  ],
  2: [
    {
      section: "Neck & Shoulder Activation",
      color: "#f0a868",
      exercises: [
        { name: "Neck Circles + Lateral Tilt", duration: 40, cues: ["Full circles first — 5 each direction", "Then: ear to shoulder, hold 5 sec each side x3", "Add gentle hand pressure for a deeper tilt", "Never force or crunch — it's a stretch, not a crack"], targets: ["Cervical spine", "Scalenes", "Upper traps"] },
        { name: "Band Pull-Aparts (or Towel)", duration: 40, reps: "3 × 15 reps", cues: ["Arms straight out in front at shoulder height", "Pull band apart to chest, squeeze shoulder blades", "Hold 1 sec at full extension", "Control the return — don't snap back"], targets: ["Rear delts", "Rhomboids", "External rotators"] },
        { name: "Prone Y-T-W Raises", duration: 50, reps: "5 reps each position", cues: ["Lie face down, arms at Y / T / W positions", "Lift arms off floor, squeeze shoulder blades", "Hold 2 sec at top of each", "Keep neck neutral — don't crane up"], targets: ["Lower traps", "Rhomboids", "Rotator cuff"] },
      ]
    },
    {
      section: "Hip Flexor & Groin",
      color: "#f0a868",
      exercises: [
        { name: "Kneeling Hip Flexor Stretch", duration: 60, bilateral: true, cues: ["Half-kneeling position — back knee on floor", "Squeeze glute of back leg — this unlocks the stretch", "Shift hips forward gently, don't arch lower back", "Hold 30 sec each side, breathe into the front of the hip"], targets: ["Psoas", "Iliacus", "Rectus femoris"] },
        { name: "Cossack Squat", duration: 60, bilateral: true, cues: ["Wide stance, shift weight to one side into a side lunge", "Opposite leg straight with toes up", "Keep torso upright as possible", "Pulse gently at the bottom — 5 pulses each side x3"], targets: ["Adductors", "Hip flexors", "Ankles", "Glutes"] },
        { name: "Frog Stretch", duration: 50, cues: ["On hands and knees, slide knees wide apart", "Push hips back and down toward the floor", "Keep feet in line with knees (not behind)", "Rock forward and back gently — 10 rocks, then hold"], targets: ["Adductors", "Hip rotators", "Groin"] },
        { name: "Pigeon Pose", duration: 70, bilateral: true, cues: ["From downward dog, bring one shin across toward front of mat", "Lower hips toward floor — pad under hip if needed", "Walk hands forward and lower chest if mobility allows", "Hold 35 sec each side — this is the most important hip stretch you can do"], targets: ["Piriformis", "Glutes", "Hip external rotators", "Hip flexors"] },
      ]
    },
    {
      section: "Spine Flow",
      color: "#f0a868",
      exercises: [
        { name: "Cat-Cow to Child's Pose Flow", duration: 60, reps: "10 full cycles", cues: ["Cat-cow x3, then push back to child's pose", "In child's pose: walk hands to each side for lat stretch", "Come forward through cow into upward dog", "Flow slowly — this is breath-matched movement"], targets: ["Full spine", "Lats", "Hips", "Thoracic extension"] },
        { name: "Thoracic Windmill (Side-Lying)", duration: 60, bilateral: true, cues: ["Lie on side, knees stacked at 90°, arms together extended", "Rotate top arm over to opposite side, following with eyes", "Let shoulder blade reach the floor — don't force it", "Hold 3 sec at end range, return. 5 reps each side"], targets: ["Thoracic spine", "Anterior chest", "Shoulder capsule"] },
      ]
    },
    {
      section: "Hamstrings & Posterior Chain",
      color: "#f0a868",
      exercises: [
        { name: "Standing Forward Fold with Sway", duration: 40, cues: ["Feet hip-width, soft knees, hinge and let head hang", "Sway gently side to side 10 times", "Then grab opposite elbows and dangle 20 sec", "Don't lock knees — this isn't about touching the floor, it's about releasing"], targets: ["Hamstrings", "Lower back", "Calves"] },
        { name: "Single-Leg RDL Stretch", duration: 50, bilateral: true, cues: ["Stand on one leg, hinge forward as far as comfortable", "Back leg extends behind for balance", "Feel the pull in standing hamstring", "Hold 25 sec each side — don't round the back"], targets: ["Hamstrings", "Glutes", "Balance"] },
        { name: "Deep Squat to Standing", duration: 40, reps: "10 reps", cues: ["Lower to deep squat, hold 3 sec", "Rise to standing — squeeze glutes at top", "Each rep try to lower a little more", "Use door frame for support until balance improves"], targets: ["Full lower body chain", "Ankles", "Hips"] },
      ]
    },
  ],
  3: [
    {
      section: "Active Shoulder Mobility",
      color: "#a78bfa",
      exercises: [
        { name: "Wall Slides", duration: 40, reps: "3 × 10 reps", cues: ["Stand with back and arms flat on wall, elbows at 90°", "Slide arms overhead — keep back, elbows, wrists touching wall", "If you can't keep contact, that's your current limit — work to it", "Slow down: 3 sec up, 2 sec hold, 3 sec down"], targets: ["Serratus anterior", "Lower traps", "Shoulder capsule"] },
        { name: "Sleeper Stretch", duration: 50, bilateral: true, cues: ["Lie on your side, bottom arm extended, elbow at 90°", "Use top hand to gently press bottom wrist toward floor", "This is internal rotation — critical for wrestling/clinch work", "Hold 25 sec each side — gentle pressure only"], targets: ["Posterior shoulder capsule", "Internal rotators"] },
        { name: "Banded Shoulder Dislocates (or towel)", duration: 40, reps: "10 slow reps", cues: ["Hold band/towel wide with straight arms", "Slowly arc overhead and behind you", "Keep arms straight throughout — if you can't, widen grip", "This is a full shoulder mobility diagnostic — note your range"], targets: ["Full shoulder capsule", "Thoracic extension", "Pecs"] },
        { name: "Bear Crawl Position Hold", duration: 40, reps: "3 × 10 sec holds", cues: ["On hands and knees, lift knees 2 inches off floor", "Neutral spine — don't sag or peak", "Hold 10 sec, lower, rest 5 sec, repeat", "This builds active shoulder stability at end ranges"], targets: ["Serratus anterior", "Core", "Wrists"] },
      ]
    },
    {
      section: "Hip & Spine Loading",
      color: "#a78bfa",
      exercises: [
        { name: "Hip 90/90 Transitions", duration: 60, reps: "10 transitions each direction", cues: ["Start in 90/90 position", "Lift knees and rotate hips to opposite 90/90", "This is active mobility — use your muscles, not hands", "Over time: hands-free transitions"], targets: ["Hip rotators", "Adductors", "Core"] },
        { name: "Loaded Pigeon (Hip Lift)", duration: 60, bilateral: true, cues: ["Get into pigeon pose", "Press into floor with hands and LIFT hips off the mat", "Lower slowly — 3 sec", "5 reps each side — this is active, not passive"], targets: ["Glutes", "Hip external rotators", "Psoas"] },
        { name: "Cossack Squat with Pause", duration: 60, bilateral: true, cues: ["Shift to one side into deep lunge", "Pause at the bottom 3 full seconds", "Drive back to center using adductors", "5 reps each side — controlled throughout"], targets: ["Adductors", "Glutes", "Ankles", "Thoracic spine"] },
        { name: "Jefferson Curl", duration: 50, reps: "5 slow reps", cues: ["Stand on edge of step or flat, chin to chest first", "Roll down vertebra by vertebra — slowly", "Feel each segment of the spine open", "This is a loaded stretch — use bodyweight only, no added weight"], targets: ["Full posterior chain", "Spine", "Hamstrings"] },
      ]
    },
    {
      section: "Ankle & Foot",
      color: "#a78bfa",
      exercises: [
        { name: "Ankle CARs (Controlled Articular Rotations)", duration: 40, bilateral: true, cues: ["Seated or standing on one foot", "Move ankle through its FULL possible range — slowly", "5 clockwise, 5 counter-clockwise each foot", "The goal is maximum range, minimum compensation from the knee"], targets: ["Full ankle joint", "Intrinsic foot muscles"] },
        { name: "Toe Yoga", duration: 30, reps: "10 reps each foot", cues: ["Lift big toe while keeping others down, then reverse", "Spread all toes as wide as possible", "Curl toes under, then extend fully", "Most people have never done this — it will feel weird at first"], targets: ["Foot intrinsics", "Plantar fascia", "Toe extensors"] },
        { name: "Knee-Over-Toe Ankle Mobilization", duration: 40, bilateral: true, cues: ["Half-kneeling, front foot flat", "Drive front knee over pinky toe as far as possible", "Heel must stay flat", "10 reps each side — this directly helps your squat depth and sprawl"], targets: ["Ankle dorsiflexion", "Achilles", "Soleus"] },
      ]
    },
  ],
  4: [
    {
      section: "Full-Body Flow (MMA-Specific)",
      color: "#f87171",
      exercises: [
        { name: "Ground-to-Stand Flow", duration: 60, reps: "8 slow reps", cues: ["Start lying on back", "Roll to one side, push to seated, stand — different path each rep", "Try: roll over shoulder, technical standup, squat to stand, sprawl to stand", "This is fundamental grappling mobility — getting up fluidly"], targets: ["Full body", "Hip flexors", "Core", "Shoulders"] },
        { name: "Squat to Thoracic Rotation Flow", duration: 50, reps: "5 reps each side", cues: ["Deep squat, both hands on floor between feet", "Lift one arm to ceiling, rotating fully", "Hold 2 sec, return to squat, alternate sides", "Keep hips low throughout — resist standing up"], targets: ["Thoracic spine", "Hips", "Ankles", "Shoulder"] },
        { name: "Inchworm with Push-Up", duration: 50, reps: "6 reps", cues: ["From standing, hinge and walk hands to plank", "One push-up (optional), then walk feet to hands", "Keep legs as straight as possible walking in/out", "Pause at the plank — check your position"], targets: ["Hamstrings", "Shoulders", "Spine", "Core"] },
        { name: "Lateral Lunge to Hip Flexor", duration: 60, bilateral: true, cues: ["Step wide to one side into lateral lunge", "Hold 2 sec, then pivot foot and drop into a half-kneeling hip flexor stretch", "Hold 3 sec, return to standing", "5 reps each side — fluid transition"], targets: ["Adductors", "Hip flexors", "Ankles", "Glutes"] },
      ]
    },
    {
      section: "Neck & Spine (Fight-Specific)",
      color: "#f87171",
      exercises: [
        { name: "Neck Nods & Rotations (Active)", duration: 40, reps: "10 each direction", cues: ["Active movement — no hands assisting", "Full yes/no/diagonal patterns", "Add slight resistance by placing hand on forehead/side of head — gentle only", "These muscles matter a lot in clinch and takedown defense"], targets: ["All cervical muscles", "Deep neck flexors"] },
        { name: "Prone Neck Extension Hold", duration: 30, reps: "3 × 5 sec holds", cues: ["Lie face down, lift head off floor and hold", "Keep chin tucked slightly — don't crane back hard", "This is a strength-through-range exercise", "5 sec hold, rest, repeat — builds neck endurance"], targets: ["Neck extensors", "Thoracic extensors"] },
        { name: "Supine Bridge with Neck Nod", duration: 40, reps: "10 reps", cues: ["Lie on back, feet flat, push hips to ceiling (glute bridge)", "At the top, nod chin to chest 3x", "Lower hips, repeat", "Neck work under load = fight-ready neck"], targets: ["Glutes", "Hamstrings", "Neck flexors", "Thoracic spine"] },
      ]
    },
    {
      section: "Breathwork & CNS Primer",
      color: "#f87171",
      exercises: [
        { name: "Box Breathing", duration: 80, reps: "5 full cycles", cues: ["Inhale 4 sec → Hold 4 sec → Exhale 4 sec → Hold 4 sec", "Use your nose for both inhale and exhale", "This activates the parasympathetic system — reduces cortisol", "The hold after exhale is the hardest part — lean into it"], targets: ["Respiratory system", "Nervous system", "Diaphragm"] },
        { name: "Crocodile Breathing", duration: 50, reps: "10 breaths", cues: ["Lie face down, hands under forehead", "Breathe into your BELLY — feel it press into the floor", "This is 360-degree diaphragmatic breathing", "Most people breathe into their chest — this corrects that pattern"], targets: ["Diaphragm", "Deep core", "Nervous system"] },
        { name: "Lateral Breathing (Side-Lying)", duration: 40, bilateral: true, cues: ["Lie on side, one hand on top ribs", "Breathe into the hand — expand ribs laterally", "Feel the side of your ribcage lift toward the ceiling", "20 sec each side — this teaches full lung expansion"], targets: ["Intercostals", "Diaphragm", "Ribcage mobility"] },
      ]
    },
  ],
};

const PHASE_TOTALS = {
  1: "22–25 min",
  2: "28–32 min",
  3: "30–35 min",
  4: "28–32 min",
};

export default function MobilityProgram() {
  const [activePhase, setActivePhase] = useState(1);
  const [activeSection, setActiveSection] = useState(0);
  const [activeExercise, setActiveExercise] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerDone, setTimerDone] = useState(false);
  const intervalRef = useRef(null);

  const sections = PROGRAM[activePhase];
  const currentSection = sections[activeSection];

  useEffect(() => {
    setActiveSection(0);
    setActiveExercise(null);
    setTimerActive(false);
    setTimeLeft(0);
    setTimerDone(false);
  }, [activePhase]);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setTimerActive(false);
            setTimerDone(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [timerActive]);

  const startTimer = (duration) => {
    clearInterval(intervalRef.current);
    setTimeLeft(duration);
    setTimerActive(true);
    setTimerDone(false);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    setTimerActive(false);
  };

  const resetTimer = (duration) => {
    clearInterval(intervalRef.current);
    setTimerActive(false);
    setTimeLeft(duration);
    setTimerDone(false);
  };

  const phaseColor = PHASES[activePhase - 1].color;
  const pct = activeExercise ? (timeLeft / activeExercise.duration) * 100 : 100;
  const circumference = 2 * Math.PI * 44;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d1117",
      color: "#e2e8f0",
      fontFamily: "'Syne', 'Trebuchet MS', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Fira+Code:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2a3441; }
        .btn { cursor: pointer; transition: all 0.18s; border: none; }
        .btn:hover { opacity: 0.82; transform: translateY(-1px); }
        .ex-row { cursor: pointer; transition: background 0.15s; }
        .ex-row:hover { background: rgba(255,255,255,0.04) !important; }
        @keyframes pulse-ring { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:0.15;transform:scale(1.08)} }
        @keyframes done-flash { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .pulse-ring { animation: pulse-ring 2s ease-in-out infinite; }
        .done-flash { animation: done-flash 0.6s ease-in-out 3; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#080c10", borderBottom: "1px solid #1a2332", padding: "20px 16px 0" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.3em", color: "#4a5568", fontFamily: "'Fira Code', monospace", marginBottom: 6 }}>
            // MORNING_MOBILITY_PROGRAM
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 4 }}>
            Daily Mobility System
          </div>
          <div style={{ fontSize: 12, color: "#4a5568", fontFamily: "'Fira Code', monospace", marginBottom: 18 }}>
            8 weeks · every morning · before work
          </div>
          {/* Phase tabs */}
          <div style={{ display: "flex", gap: 6, paddingBottom: 0 }}>
            {PHASES.map(p => (
              <button key={p.id} className="btn" onClick={() => setActivePhase(p.id)} style={{
                flex: 1,
                padding: "10px 6px",
                background: activePhase === p.id ? p.color : "transparent",
                color: activePhase === p.id ? "#080c10" : "#4a5568",
                borderRadius: "8px 8px 0 0",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textAlign: "center",
                lineHeight: 1.4,
                border: "none",
              }}>
                P{p.id}<br />
                <span style={{ fontWeight: 400, fontSize: 9 }}>WK {p.weeks}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 60px" }}>

        {/* Phase info */}
        <div style={{ padding: "14px 16px", background: "#0f1923", borderRadius: 10, marginBottom: 20, borderLeft: `3px solid ${phaseColor}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: phaseColor, marginBottom: 3 }}>{PHASES[activePhase - 1].label}</div>
            <div style={{ fontSize: 12, color: "#64748b", fontFamily: "'Fira Code', monospace", lineHeight: 1.5, maxWidth: 420 }}>{PHASES[activePhase - 1].desc}</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0, paddingLeft: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#e2e8f0" }}>{PHASE_TOTALS[activePhase]}</div>
            <div style={{ fontSize: 9, fontFamily: "'Fira Code', monospace", color: "#4a5568", letterSpacing: "0.12em" }}>DAILY</div>
          </div>
        </div>

        {/* Exercise detail / timer */}
        {activeExercise && (
          <div style={{ background: "#0f1923", borderRadius: 14, marginBottom: 20, overflow: "hidden", border: `1px solid ${phaseColor}22` }}>
            {/* Timer area */}
            <div style={{ background: "#080c10", padding: "24px 20px", display: "flex", alignItems: "center", gap: 24, borderBottom: "1px solid #1a2332" }}>
              {/* SVG Timer */}
              <div style={{ position: "relative", flexShrink: 0 }}>
                {timerActive && (
                  <div className="pulse-ring" style={{
                    position: "absolute", inset: -6, borderRadius: "50%",
                    border: `2px solid ${phaseColor}`, pointerEvents: "none",
                  }} />
                )}
                <svg width={100} height={100} style={{ transform: "rotate(-90deg)" }}>
                  <circle cx={50} cy={50} r={44} fill="none" stroke="#1a2332" strokeWidth={5} />
                  <circle cx={50} cy={50} r={44} fill="none" stroke={timerDone ? "#4ade80" : phaseColor} strokeWidth={5}
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - pct / 100)}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s" }}
                  />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <div className={timerDone ? "done-flash" : ""} style={{ fontSize: timerDone ? 13 : 22, fontWeight: 800, color: timerDone ? "#4ade80" : "#e2e8f0", fontFamily: timerDone ? "'Syne', sans-serif" : "'Fira Code', monospace" }}>
                    {timerDone ? "DONE" : timeLeft > 0 ? `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}` : `${Math.floor(activeExercise.duration / 60)}:${String(activeExercise.duration % 60).padStart(2, "0")}`}
                  </div>
                  {!timerDone && <div style={{ fontSize: 9, color: "#4a5568", fontFamily: "'Fira Code', monospace" }}>sec</div>}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 9, fontFamily: "'Fira Code', monospace", color: "#4a5568", letterSpacing: "0.15em", marginBottom: 4 }}>NOW DOING</div>
                <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 6, lineHeight: 1.2 }}>{activeExercise.name}</div>
                {activeExercise.reps && (
                  <div style={{ fontSize: 11, fontFamily: "'Fira Code', monospace", color: phaseColor, marginBottom: 8 }}>{activeExercise.reps}</div>
                )}
                {activeExercise.bilateral && (
                  <div style={{ fontSize: 10, background: "#1a2332", borderRadius: 4, padding: "3px 8px", display: "inline-block", color: "#94a3b8", fontFamily: "'Fira Code', monospace" }}>BOTH SIDES</div>
                )}
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  {!timerActive && !timerDone && (
                    <button className="btn" onClick={() => startTimer(activeExercise.duration)} style={{ padding: "8px 18px", background: phaseColor, color: "#080c10", borderRadius: 6, fontSize: 11, fontWeight: 800, letterSpacing: "0.08em" }}>
                      START
                    </button>
                  )}
                  {timerActive && (
                    <button className="btn" onClick={stopTimer} style={{ padding: "8px 18px", background: "#1a2332", color: "#e2e8f0", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
                      PAUSE
                    </button>
                  )}
                  {!timerActive && timeLeft > 0 && !timerDone && (
                    <button className="btn" onClick={() => setTimerActive(true)} style={{ padding: "8px 18px", background: phaseColor, color: "#080c10", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>
                      RESUME
                    </button>
                  )}
                  {(timerDone || timeLeft > 0) && (
                    <button className="btn" onClick={() => resetTimer(activeExercise.duration)} style={{ padding: "8px 14px", background: "#1a2332", color: "#94a3b8", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
                      RESET
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Coaching cues */}
            <div style={{ padding: "16px 20px" }}>
              <div style={{ fontSize: 10, fontFamily: "'Fira Code', monospace", color: "#4a5568", letterSpacing: "0.15em", marginBottom: 10 }}>COACHING CUES</div>
              {activeExercise.cues.map((cue, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 18, height: 18, borderRadius: "50%", background: `${phaseColor}22`, border: `1px solid ${phaseColor}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: phaseColor, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.55, fontFamily: "'Fira Code', monospace" }}>{cue}</div>
                </div>
              ))}
              <div style={{ marginTop: 12, padding: "8px 12px", background: "#080c10", borderRadius: 6, display: "flex", flexWrap: "wrap", gap: 6 }}>
                {activeExercise.targets.map((t, i) => (
                  <span key={i} style={{ fontSize: 10, fontFamily: "'Fira Code', monospace", color: phaseColor, background: `${phaseColor}12`, padding: "2px 8px", borderRadius: 3 }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Section nav */}
        <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
          {sections.map((sec, i) => (
            <button key={i} className="btn" onClick={() => { setActiveSection(i); setActiveExercise(null); stopTimer(); }} style={{
              padding: "6px 12px",
              background: activeSection === i ? phaseColor : "#0f1923",
              color: activeSection === i ? "#080c10" : "#4a5568",
              borderRadius: 20,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.06em",
              border: activeSection === i ? "none" : "1px solid #1a2332",
            }}>{sec.section}</button>
          ))}
        </div>

        {/* Exercise list */}
        <div style={{ background: "#0f1923", borderRadius: 12, overflow: "hidden", border: "1px solid #1a2332" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #1a2332", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: phaseColor }}>{currentSection.section}</div>
            <div style={{ fontSize: 10, fontFamily: "'Fira Code', monospace", color: "#4a5568" }}>
              {currentSection.exercises.length} exercises
            </div>
          </div>
          {currentSection.exercises.map((ex, i) => {
            const isActive = activeExercise?.name === ex.name;
            return (
              <div key={i} className="ex-row" onClick={() => { setActiveExercise(ex); resetTimer(ex.duration); }} style={{
                padding: "14px 16px",
                borderBottom: i < currentSection.exercises.length - 1 ? "1px solid #1a2332" : "none",
                background: isActive ? `${phaseColor}10` : "transparent",
                display: "flex", alignItems: "center", gap: 14,
                borderLeft: isActive ? `3px solid ${phaseColor}` : "3px solid transparent",
              }}>
                <div style={{ minWidth: 44, height: 44, borderRadius: 8, background: isActive ? `${phaseColor}20` : "#080c10", border: `1px solid ${isActive ? phaseColor : "#1a2332"}`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: isActive ? phaseColor : "#4a5568", fontFamily: "'Fira Code', monospace", lineHeight: 1 }}>
                    {ex.duration >= 60 ? `${Math.floor(ex.duration / 60)}:${String(ex.duration % 60).padStart(2, "0")}` : ex.duration}
                  </div>
                  {ex.duration < 60 && <div style={{ fontSize: 8, color: "#4a5568", fontFamily: "'Fira Code', monospace" }}>sec</div>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3, color: isActive ? "#fff" : "#e2e8f0" }}>{ex.name}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {ex.reps && <span style={{ fontSize: 10, fontFamily: "'Fira Code', monospace", color: phaseColor }}>{ex.reps}</span>}
                    {ex.bilateral && <span style={{ fontSize: 9, fontFamily: "'Fira Code', monospace", color: "#4a5568", background: "#1a2332", padding: "1px 6px", borderRadius: 3 }}>BILATERAL</span>}
                  </div>
                  <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                    {ex.targets.slice(0, 2).map((t, ti) => (
                      <span key={ti} style={{ fontSize: 9, fontFamily: "'Fira Code', monospace", color: "#4a5568" }}>{t}{ti < Math.min(ex.targets.length, 2) - 1 ? " ·" : ""}</span>
                    ))}
                  </div>
                </div>
                <div style={{ color: isActive ? phaseColor : "#2a3441", fontSize: 16, flexShrink: 0 }}>▶</div>
              </div>
            );
          })}
        </div>

        {/* Footer tip */}
        <div style={{ marginTop: 16, padding: "12px 16px", background: "#080c10", borderRadius: 8, border: "1px solid #1a2332", fontSize: 11, fontFamily: "'Fira Code', monospace", color: "#4a5568", lineHeight: 1.6, textAlign: "center" }}>
          tap any exercise → read cues → hit START → move with intention
        </div>
      </div>
    </div>
  );
}
