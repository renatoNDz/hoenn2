"use client";
import { useGameStore } from "@/store/gameStore";
import { HOENN_STARTER_DEX } from "@/data/hoenn";
import { SkyBackground } from "./SkyBackground";

export function GameOverScreen() {
  const { run, abandonRun, setScreen } = useGameStore();
  const spriteId = run.character ? HOENN_STARTER_DEX[run.character.id] : 252;

  return (
    <SkyBackground>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 50, gap: 16 }}>
        <h2 style={{ fontFamily: "Courier New, monospace", fontWeight: 900, fontSize: 24, color: "#c03028", textShadow: "2px 2px 0 #601010" }}>
          BLACKED OUT!
        </h2>
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${spriteId}.png`}
          alt={run.character?.name ?? "Starter"}
          style={{ width: 80, height: 80, filter: "grayscale(1) brightness(0.5)" }}
        />

        <div className="poke-card" style={{ padding: "16px 24px", textAlign: "center" }}>
          <p style={{ fontFamily: "Courier New, monospace", fontSize: 11, color: "#5a5a7a", marginBottom: 12 }}>
            {run.character?.name} fainted on Floor {run.floor}.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[
              ["FLOOR", run.floor],
              ["BATTLES", run.stats.battlesWon],
              ["KILLS", run.stats.kills],
              ["DAMAGE", run.stats.damageDealt],
            ].map(([key, value]) => (
              <div key={String(key)} style={{ background: "#e8e0c4", border: "2px solid #8a7a5a", padding: "6px" }}>
                <p style={{ fontFamily: "Courier New, monospace", fontSize: 8, color: "#5a5a7a" }}>{key}</p>
                <p style={{ fontFamily: "Courier New, monospace", fontWeight: 900, fontSize: 18, color: "#1a1a2e" }}>{value}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button
              className="poke-btn"
              onClick={() => {
                abandonRun();
                setScreen("character_select");
              }}
              style={{ background: "#f0f0d0", color: "#1a1a2e", padding: "10px 20px", fontSize: 12, border: "3px solid #8a7a5a" }}
            >
              Try Again
            </button>
            <button
              className="poke-btn"
              onClick={abandonRun}
              style={{ background: "#2a2a3a", color: "#f0f0d0", padding: "10px 20px", fontSize: 12, border: "3px solid #111" }}
            >
              Menu
            </button>
          </div>
        </div>
      </div>
    </SkyBackground>
  );
}

export function VictoryScreen() {
  const { run, abandonRun, setScreen } = useGameStore();
  const spriteId = run.character ? HOENN_STARTER_DEX[run.character.id] : 252;

  return (
    <SkyBackground>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 40, gap: 16 }}>
        <h2 style={{ fontFamily: "Courier New, monospace", fontWeight: 900, fontSize: 24, color: "#f0c020", textShadow: "2px 2px 0 #a06010" }}>
          HALL OF FAME!
        </h2>
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${spriteId}.png`}
          alt={run.character?.name ?? "Starter"}
          style={{ width: 96, height: 96 }}
          className="animate-shine"
        />

        <div className="poke-card" style={{ padding: "16px 24px", textAlign: "center" }}>
          <p style={{ fontFamily: "Courier New, monospace", fontSize: 11, color: "#3a8a3a", marginBottom: 12 }}>
            {run.character?.name} cleared the Hoenn badge path.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[
              ["BATTLES", run.stats.battlesWon],
              ["KILLS", run.stats.kills],
              ["DAMAGE", run.stats.damageDealt],
              ["GOLD", run.gold],
            ].map(([key, value]) => (
              <div key={String(key)} style={{ background: "#f0e8c0", border: "2px solid #c0a020", padding: "6px" }}>
                <p style={{ fontFamily: "Courier New, monospace", fontSize: 8, color: "#5a5a7a" }}>{key}</p>
                <p style={{ fontFamily: "Courier New, monospace", fontWeight: 900, fontSize: 18, color: "#f0c020" }}>{value}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button
              className="poke-btn"
              onClick={() => {
                abandonRun();
                setScreen("character_select");
              }}
              style={{ background: "#f0c020", color: "#1a1a2e", padding: "10px 20px", fontSize: 12, border: "3px solid #a06010" }}
            >
              Play Again
            </button>
            <button
              className="poke-btn"
              onClick={abandonRun}
              style={{ background: "#2a2a3a", color: "#f0f0d0", padding: "10px 20px", fontSize: 12, border: "3px solid #111" }}
            >
              Menu
            </button>
          </div>
        </div>
      </div>
    </SkyBackground>
  );
}
