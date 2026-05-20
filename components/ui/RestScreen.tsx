"use client";
import { useGameStore } from "@/store/gameStore";
import { HOENN_STARTER_DEX } from "@/data/hoenn";
import { SkyBackground } from "./SkyBackground";

export function RestScreen() {
  const { run, rest } = useGameStore();
  const healAmt = Math.floor((run.player?.stats.maxHp ?? 0) * 0.3);
  const spriteId = run.character ? HOENN_STARTER_DEX[run.character.id] : 252;
  const hpPct = run.player ? (run.player.stats.hp / run.player.stats.maxHp) * 100 : 100;

  return (
    <SkyBackground>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 50, gap: 20 }}>
        <h2 style={{ fontFamily: "Courier New, monospace", fontWeight: 900, fontSize: 20, color: "#f0c020", textShadow: "2px 2px 0 #a06010" }}>
          POKEMON CENTER
        </h2>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 80, height: 24, background: "#e84040", border: "3px solid #1a1a2e", borderBottom: "none" }} />
          <div style={{ width: 100, height: 60, background: "#f0f0e8", border: "3px solid #1a1a2e", display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}>
            <div style={{ width: 20, height: 30, background: "#88aadd", border: "2px solid #1a1a2e" }} />
            <div style={{ width: 8, height: 40, background: "#e84040", border: "2px solid #1a1a2e" }} />
            <div style={{ width: 20, height: 30, background: "#88aadd", border: "2px solid #1a1a2e" }} />
          </div>
        </div>

        <div className="poke-card" style={{ width: 260, padding: "16px", textAlign: "center" }}>
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${spriteId}.png`}
            alt={run.character?.name ?? "Starter"}
            style={{ width: 80, height: 80 }}
            className="animate-bounce-sprite"
          />

          <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 13, color: "#1a1a2e", marginTop: 8 }}>
            {run.character?.name?.toUpperCase()}
          </p>

          <div style={{ margin: "10px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
              <span style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 10, color: "#48c048" }}>HP</span>
              <div className="hp-bar-container" style={{ flex: 1 }}>
                <div className="hp-bar-fill" style={{ width: `${hpPct}%`, background: hpPct > 50 ? "#48c048" : "#f8d030" }} />
              </div>
            </div>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 10, color: "#5a5a7a" }}>
              {run.player?.stats.hp}/{run.player?.stats.maxHp}
            </p>
          </div>

          <p style={{ fontFamily: "Courier New, monospace", fontSize: 10, color: "#3a8a3a", marginBottom: 12 }}>
            Restores +{healAmt} HP
          </p>

          <button
            onClick={rest}
            className="poke-btn"
            style={{
              width: "100%",
              background: "#e84040",
              color: "white",
              padding: "10px",
              fontSize: 13,
              border: "3px solid #a02020",
            }}
          >
            Rest Here
          </button>
        </div>
      </div>
    </SkyBackground>
  );
}
