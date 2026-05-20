"use client";
import { useGameStore } from "@/store/gameStore";
import { SkyBackground } from "@/components/ui/SkyBackground";
import { HOENN_BADGES, HOENN_GYM_LEADERS, HOENN_ROUTES_BY_FLOOR, HOENN_STARTER_DEX } from "@/data/hoenn";
import type { MapNode } from "@/lib/types";

const NODE_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  combat: { label: "Route Trainer", color: "#c87820" },
  elite: { label: "Gym Trainer", color: "#c03028" },
  event: { label: "Tall Grass", color: "#8b8b8b" },
  shop: { label: "Poke Mart", color: "#309f77" },
  rest: { label: "Pokemon Center", color: "#e84040" },
  boss: { label: "Gym Leader", color: "#6f60d8" },
};

function NodeSprite({
  type,
  available,
  completed,
}: {
  type: string;
  available: boolean;
  completed: boolean;
}) {
  const baseStyle = {
    opacity: completed ? 0.45 : available ? 1 : 0.55,
    filter: completed ? "grayscale(0.8)" : available ? "none" : "grayscale(0.5)",
  };

  if (type === "combat") {
    return (
      <div style={baseStyle}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#d83c38", border: "3px solid #1a1a2e", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 11, height: 3, background: "#1a1a2e" }} />
          <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#f0f0ea", border: "2px solid #1a1a2e", position: "absolute", top: 7, left: 7 }} />
        </div>
      </div>
    );
  }

  if (type === "elite") {
    return (
      <div style={baseStyle}>
        <div style={{ width: 28, height: 32, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 12, height: 12, background: "#f3c458", border: "2px solid #1a1a2e" }} />
          <div style={{ width: 16, height: 11, background: "#244ea2", border: "2px solid #1a1a2e", marginTop: 1 }} />
          <div style={{ display: "flex", gap: 2, marginTop: 1 }}>
            <div style={{ width: 5, height: 8, background: "#1b2259", border: "1px solid #111" }} />
            <div style={{ width: 5, height: 8, background: "#1b2259", border: "1px solid #111" }} />
          </div>
        </div>
      </div>
    );
  }

  if (type === "boss") {
    return (
      <div style={baseStyle}>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#6f60d8", border: "3px solid #1a1a2e", boxShadow: available ? "0 0 10px rgba(111,96,216,0.55)" : "none" }} />
      </div>
    );
  }

  if (type === "rest") {
    return (
      <div style={baseStyle}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 30, height: 10, background: "#e84040", border: "2px solid #1a1a2e", borderBottom: "none" }} />
          <div style={{ width: 30, height: 16, background: "#f2efe5", border: "2px solid #1a1a2e", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 10, background: "#98b8ea", border: "1px solid #1a1a2e" }} />
          </div>
        </div>
      </div>
    );
  }

  if (type === "shop") {
    return (
      <div style={baseStyle}>
        <div style={{ width: 24, height: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 8, height: 5, background: "#f2efe5", border: "2px solid #1a1a2e", borderBottom: "none" }} />
          <div style={{ width: 18, height: 20, background: "#67c7a4", border: "2px solid #1a1a2e", borderRadius: "0 0 4px 4px" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={baseStyle}>
      <div style={{ width: 28, height: 28, background: "#f2efe5", border: "3px solid #8a7a5a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Courier New, monospace", fontWeight: 900, color: "#5a5a7a" }}>
        ?
      </div>
    </div>
  );
}

export function MapScreen() {
  const { run, selectNode, abandonRun } = useGameStore();
  if (!run.map || !run.player || !run.character) return null;

  const { nodes, floors } = run.map;
  const byFloor: Record<number, MapNode[]> = {};
  for (const node of nodes) {
    if (!byFloor[node.floor]) byFloor[node.floor] = [];
    byFloor[node.floor].push(node);
  }

  const NODE_W = 520;
  const NODE_H = 56;
  const SVG_H = floors * NODE_H + 40;
  const pos: Record<string, { x: number; y: number }> = {};

  for (const node of nodes) {
    const floorNodes = byFloor[node.floor] ?? [];
    const count = floorNodes.length;
    const spacing = NODE_W / (count + 1);
    const sortedIdx = [...floorNodes].sort((a, b) => a.col - b.col).findIndex((entry) => entry.id === node.id);
    pos[node.id] = {
      x: spacing * (sortedIdx + 1),
      y: SVG_H - (node.floor / floors) * SVG_H - 10,
    };
  }

  const hpPct = (run.player.stats.hp / run.player.stats.maxHp) * 100;
  const hpColor = hpPct > 50 ? "#48c048" : hpPct > 25 ? "#f8d030" : "#f04040";
  const spriteId = HOENN_STARTER_DEX[run.character.id];
  const currentRoute = run.floor > 0 ? HOENN_ROUTES_BY_FLOOR[run.floor - 1] : "Littleroot Start";
  const nextLeader = HOENN_GYM_LEADERS[Math.min(Math.floor(run.floor / 2), HOENN_GYM_LEADERS.length - 1)];
  const earnedBadges = Math.min(HOENN_BADGES.length, Math.floor(run.floor / 1.5));

  return (
    <SkyBackground>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "16px",
          gap: 12,
          minHeight: "100vh",
          flexWrap: "wrap",
        }}
      >
        <div className="poke-card" style={{ width: 150, padding: "10px 8px", marginTop: 4 }}>
          <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 11, color: "#1a1a2e", textAlign: "center", marginBottom: 8 }}>
            TEAM
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${spriteId}.png`}
              alt={run.character.name}
              style={{ width: 56, height: 56 }}
            />
            <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 12, color: "#1a1a2e" }}>
              {run.character.name}
            </p>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 10, color: "#5a5a7a" }}>
              Lv.{Math.floor(run.floor / 2) + 5}
            </p>
            <div className="hp-bar-container" style={{ width: "100%" }}>
              <div className="hp-bar-fill" style={{ width: `${hpPct}%`, background: hpColor }} />
            </div>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 9, color: "#5a5a7a" }}>
              {run.player.stats.hp}/{run.player.stats.maxHp}
            </p>
          </div>

          <div style={{ marginTop: 10, borderTop: "2px solid #8a7a5a", paddingTop: 8 }}>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 9, color: "#5a5a7a", marginBottom: 3 }}>
              Current route
            </p>
            <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 11, color: "#1a1a2e" }}>
              {currentRoute}
            </p>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 9, color: "#5a5a7a", marginTop: 8 }}>
              Next leader
            </p>
            <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 11, color: "#1a1a2e" }}>
              {nextLeader}
            </p>
          </div>

          <div style={{ marginTop: 10, borderTop: "2px solid #8a7a5a", paddingTop: 8 }}>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 9, color: "#5a5a7a", marginBottom: 2 }}>
              Gold {run.gold}
            </p>
            <p style={{ fontFamily: "Courier New, monospace", fontSize: 9, color: "#5a5a7a" }}>
              Floor {run.floor}/{run.map.floors}
            </p>
          </div>

          <button
            onClick={abandonRun}
            className="poke-btn"
            style={{
              marginTop: 10,
              width: "100%",
              background: "#c03028",
              color: "white",
              padding: "4px",
              fontSize: 9,
              border: "2px solid #801008",
            }}
          >
            Give Up
          </button>
        </div>

        <div className="poke-card" style={{ width: NODE_W + 20, padding: 8, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(0,0,0,0.04) 15px, rgba(0,0,0,0.04) 16px), repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(0,0,0,0.04) 15px, rgba(0,0,0,0.04) 16px)",
              backgroundColor: "#83ce94",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "inset 0 0 0 12px rgba(34,100,34,0.7)",
              zIndex: 1,
              pointerEvents: "none",
              borderRadius: 2,
            }}
          />

          <div style={{ position: "relative", zIndex: 2, height: SVG_H + 40 }}>
            <div style={{ textAlign: "center", paddingTop: 6, marginBottom: 8 }}>
              <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 12, color: "#1a1a2e" }}>
                Hoenn Badge Path
              </p>
              <p style={{ fontFamily: "Courier New, monospace", fontSize: 10, color: "#4f5d87" }}>
                Branch through catches, trainers, marts, and gym checkpoints.
              </p>
            </div>

            <svg width={NODE_W} height={SVG_H + 20} style={{ position: "absolute", top: 34, left: 0 }}>
              {nodes.map((node) =>
                node.connections.map((targetId) => {
                  const from = pos[node.id];
                  const to = pos[targetId];
                  if (!from || !to) return null;
                  return (
                    <line
                      key={`${node.id}-${targetId}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className={`path-line${node.completed ? " active" : ""}`}
                    />
                  );
                }),
              )}
            </svg>

            {nodes.map((node) => {
              const point = pos[node.id];
              if (!point) return null;
              const available = node.available && !node.completed;
              const completed = node.completed;
              const config = NODE_TYPE_CONFIG[node.type] ?? NODE_TYPE_CONFIG.combat;

              return (
                <div
                  key={node.id}
                  onClick={() => available && selectNode(node)}
                  title={config.label}
                  className={`map-node ${available ? "available" : completed ? "completed" : "locked"}`}
                  style={{
                    position: "absolute",
                    left: point.x - 18,
                    top: point.y + 32,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <NodeSprite type={node.type} available={available} completed={completed} />
                  <span
                    style={{
                      fontFamily: "Courier New, monospace",
                      fontSize: 8,
                      color: config.color,
                      background: "rgba(240, 240, 224, 0.9)",
                      padding: "1px 4px",
                      border: "1px solid rgba(0,0,0,0.15)",
                    }}
                  >
                    {config.label}
                  </span>
                  {completed && (
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        background: "#48c048",
                        border: "2px solid #1a1a2e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "absolute",
                        top: -6,
                        right: -6,
                        fontSize: 9,
                      }}
                    >
                      ✓
                    </div>
                  )}
                </div>
              );
            })}

            {run.floor > 0 && run.map.currentNodeId && (() => {
              const currentNode = nodes.find((node) => node.id === run.map?.currentNodeId);
              if (!currentNode) return null;
              const point = pos[currentNode.id];
              if (!point) return null;
              return (
                <div style={{ position: "absolute", left: point.x - 12, top: point.y + 25, zIndex: 10 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: "#f4d260",
                      border: "3px solid #1a1a2e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f0f0f0", border: "1px solid #1a1a2e" }} />
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        <div className="poke-card" style={{ width: 165, padding: "10px 8px", marginTop: 4 }}>
          <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 11, color: "#1a1a2e", marginBottom: 8 }}>
            BADGES
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {HOENN_BADGES.map((badge, index) => {
              const earned = index < earnedBadges;
              return (
                <div key={badge} title={`${badge} - ${HOENN_GYM_LEADERS[index]}`}>
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      marginBottom: 2,
                      background: earned ? "#f0c020" : "#d4c9a8",
                      border: "2px solid #8a7a5a",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: earned ? "0 0 6px rgba(240,192,32,0.6)" : "none",
                    }}
                  >
                    {earned ? <span style={{ fontSize: 10 }}>★</span> : null}
                  </div>
                  <p style={{ fontFamily: "Courier New, monospace", fontSize: 7, color: "#5a5a7a", lineHeight: 1.25 }}>
                    {badge}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 12, borderTop: "2px solid #8a7a5a", paddingTop: 8 }}>
            <p style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 11, color: "#1a1a2e", marginBottom: 6 }}>
              MOVES
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {run.skills.map((skill) => (
                <div key={skill.id} style={{ fontFamily: "Courier New, monospace", fontSize: 8, color: "#1a1a2e", background: "#e8e0c4", border: "1px solid #8a7a5a", padding: "2px 4px" }}>
                  {skill.name} EP {skill.energyCost}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkyBackground>
  );
}
