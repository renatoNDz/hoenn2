"use client";
import { useGameStore } from "@/store/gameStore";
import { CHARACTERS } from "@/data/characters";
import { HOENN_STARTER_DEX } from "@/data/hoenn";
import { SkyBackground } from "@/components/ui/SkyBackground";

const TYPE_COLOR: Record<string, string> = {
  grass: "#78c850",
  fire: "#f08030",
  water: "#6890f0",
  poison: "#a040a0",
  fighting: "#c03028",
  psychic: "#f85888",
};

const STAT_LABELS: Record<string, string> = {
  maxHp: "HP",
  attack: "ATK",
  defense: "DEF",
  speed: "SPD",
};

export function CharacterSelectScreen() {
  const { startRun, setScreen } = useGameStore();

  return (
    <SkyBackground>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 30,
          paddingBottom: 26,
        }}
      >
        <h2
          style={{
            fontFamily: "Courier New, monospace",
            fontWeight: 900,
            fontSize: 22,
            color: "#f0c020",
            letterSpacing: 2,
            marginBottom: 24,
            textShadow: "2px 2px 0 #a06010",
          }}
        >
          Choose Your Hoenn Starter!
        </h2>

        <div style={{ display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
          {CHARACTERS.map((char) => {
            const spriteId = HOENN_STARTER_DEX[char.id];
            const typeColor = TYPE_COLOR[char.types[0]] ?? "#a8a878";
            const stats = char.baseStats;

            return (
              <button
                key={char.id}
                onClick={() => startRun(char.id)}
                className="poke-card animate-fade-in"
                style={{
                  width: 194,
                  padding: "16px 14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                  border: "3px solid #8a7a5a",
                  transition: "transform 0.15s, box-shadow 0.15s",
                  background: "#efe8cb",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "4px 8px 0 #6a5a3a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "4px 4px 0 #6a5a3a";
                }}
              >
                <div style={{ alignSelf: "flex-start", fontSize: 14, color: "#c83020" }}>●</div>

                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${spriteId}.png`}
                  alt={char.name}
                  style={{ width: 72, height: 72 }}
                  className="animate-bounce-sprite"
                />

                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontFamily: "Courier New, monospace",
                      fontWeight: 700,
                      fontSize: 17,
                      color: "#1a1a2e",
                    }}
                  >
                    {char.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "Courier New, monospace",
                      fontSize: 11,
                      color: "#5a5a7a",
                    }}
                  >
                    Lv. 5
                  </p>
                </div>

                <div style={{ display: "flex", gap: 4 }}>
                  {char.types.map((type) => (
                    <span key={type} className="type-badge" style={{ background: TYPE_COLOR[type] ?? "#a8a878" }}>
                      {type}
                    </span>
                  ))}
                </div>

                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
                  {Object.entries({
                    maxHp: stats.maxHp,
                    attack: stats.attack,
                    defense: stats.defense,
                    speed: stats.speed,
                  }).map(([key, value]) => (
                    <div key={key} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <span
                        style={{
                          fontFamily: "Courier New, monospace",
                          fontSize: 9,
                          color: "#5a5a7a",
                          width: 28,
                        }}
                      >
                        {STAT_LABELS[key]}
                      </span>
                      <div className="hp-bar-container" style={{ flex: 1, height: 6, border: "1px solid #382818" }}>
                        <div
                          className="hp-bar-fill"
                          style={{
                            width: `${(value / 95) * 100}%`,
                            background: typeColor,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: "Courier New, monospace",
                          fontSize: 9,
                          color: "#1a1a2e",
                          width: 20,
                          textAlign: "right",
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ width: "100%" }}>
                  <div className="hp-bar-container">
                    <div className="hp-bar-fill" style={{ width: "100%", background: "#48c048" }} />
                  </div>
                  <p
                    style={{
                      fontFamily: "Courier New, monospace",
                      fontSize: 9,
                      color: "#5a5a7a",
                      marginTop: 2,
                    }}
                  >
                    {stats.maxHp}/{stats.maxHp}
                  </p>
                </div>

                {char.starterSkills[0] && (
                  <div
                    style={{
                      width: "100%",
                      background: "#e8e0c4",
                      border: "2px solid #8a7a5a",
                      padding: "6px 8px",
                      textAlign: "center",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "Courier New, monospace",
                        fontWeight: 700,
                        fontSize: 13,
                        color: "#1a1a2e",
                        marginBottom: 4,
                      }}
                    >
                      {char.starterSkills[0].name}
                    </p>
                    <div style={{ display: "flex", gap: 4, justifyContent: "center", flexWrap: "wrap" }}>
                      <span className="type-badge" style={{ background: "#7b52ab" }}>
                        special
                      </span>
                      <span className="type-badge" style={{ background: TYPE_COLOR[char.types[0]] ?? "#a8a878" }}>
                        {char.types[0]}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: "Courier New, monospace",
                        fontSize: 10,
                        color: "#5a5a7a",
                        marginTop: 4,
                      }}
                    >
                      {char.starterSkills[0].baseDamage ?? 0} PWR
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setScreen("main_menu")}
          className="poke-btn"
          style={{
            marginTop: 20,
            background: "#2a2a3a",
            color: "#f0f0d0",
            padding: "8px 20px",
            fontSize: 12,
            border: "3px solid #111",
          }}
        >
          Back
        </button>
      </div>
    </SkyBackground>
  );
}
