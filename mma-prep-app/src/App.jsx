import { useState } from "react";
import WorkoutProgram from "./WorkoutProgram";
import MealPlan from "./MealPlan";
import MobilityProgram from "./MobilityProgram";
import BeachWorkout from "./BeachWorkout";

const NAV = [
  { id: "workout", label: "Training", icon: "💪", color: "#4ade80" },
  { id: "mobility", label: "Mobility", icon: "🧘", color: "#7dd3c8" },
  { id: "meal", label: "Nutrition", icon: "🍗", color: "#c9b99a" },
  { id: "beach", label: "Beach", icon: "🥊", color: "#06b6d4" },
];

export default function App() {
  const [active, setActive] = useState("workout");

  const activeNav = NAV.find(n => n.id === active);

  return (
    <div style={{ minHeight: "100vh", background: "#060f18", paddingBottom: 72 }}>
      {/* Page content */}
      <div style={{ display: active === "workout" ? "block" : "none" }}><WorkoutProgram /></div>
      <div style={{ display: active === "mobility" ? "block" : "none" }}><MobilityProgram /></div>
      <div style={{ display: active === "meal" ? "block" : "none" }}><MealPlan /></div>
      <div style={{ display: active === "beach" ? "block" : "none" }}><BeachWorkout /></div>

      {/* Bottom nav */}
      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "rgba(6, 10, 18, 0.96)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid #0f2030",
        display: "flex",
        zIndex: 1000,
        paddingBottom: "env(safe-area-inset-bottom)",
      }}>
        {NAV.map(nav => {
          const isActive = active === nav.id;
          return (
            <button key={nav.id} onClick={() => setActive(nav.id)} style={{
              flex: 1, border: "none", background: "transparent",
              padding: "10px 4px 8px",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              cursor: "pointer",
              borderTop: `2px solid ${isActive ? nav.color : "transparent"}`,
              transition: "all 0.15s",
            }}>
              <span style={{ fontSize: 20 }}>{nav.icon}</span>
              <span style={{
                fontSize: 9, fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.06em",
                color: isActive ? nav.color : "#2a4060",
                fontWeight: isActive ? 700 : 400,
                transition: "color 0.15s",
              }}>{nav.label.toUpperCase()}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
