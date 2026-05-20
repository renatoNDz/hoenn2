"use client";
import { useGameStore } from "@/store/gameStore";
import { SkyBackground } from "./SkyBackground";

function MenuButton({
  label,
  onClick,
  disabled = false,
  tone = "light",
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  tone?: "light" | "danger" | "dark";
}) {
  const palette =
    tone === "danger"
      ? { bg: "#c83020", fg: "#fff6ea", border: "#7a180f" }
      : tone === "dark"
        ? { bg: "#2a2a3a", fg: "#f6f1de", border: "#111111" }
        : { bg: "#f0f0d0", fg: "#1a1a2e", border: "#8a7a5a" };

  return (
    <button
      className="poke-btn"
      onClick={onClick}
      disabled={disabled}
      style={{
        background: palette.bg,
        color: palette.fg,
        padding: "11px 64px",
        fontSize: 15,
        border: `3px solid ${palette.border}`,
        opacity: disabled ? 0.55 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        minWidth: 220,
      }}
    >
      {label}
    </button>
  );
}

export function MainMenuScreen() {
  const { setScreen } = useGameStore();

  return (
    <SkyBackground>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 34,
          paddingBottom: 36,
          gap: 16,
          minHeight: "100vh",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <h1
            style={{
              fontFamily: "Courier New, monospace",
              fontWeight: 900,
              fontSize: 56,
              color: "#f0c020",
              letterSpacing: 4,
              textShadow: "3px 3px 0 #9f6616, 0 0 18px rgba(240,192,32,0.35)",
              lineHeight: 1,
            }}
          >
            POKELIKE
          </h1>
          <p
            style={{
              fontFamily: "Courier New, monospace",
              fontWeight: 700,
              fontSize: 14,
              color: "#ba7c1e",
              marginTop: 10,
            }}
          >
            Pokemon Roguelike
          </p>
          <p
            style={{
              fontFamily: "Courier New, monospace",
              fontSize: 11,
              color: "#4d5d92",
              marginTop: 6,
            }}
          >
            Hoenn run - v2 prototype
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: "Courier New, monospace",
              fontWeight: 700,
              fontSize: 13,
              color: "#1a1a2e",
            }}
          >
            Gen:
          </span>
          <button
            className="poke-btn"
            style={{
              background: "#c03028",
              color: "white",
              padding: "4px 15px",
              fontSize: 13,
              border: "3px solid #7a1812",
            }}
          >
            III
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
          <MenuButton label="Normal Mode" onClick={() => setScreen("character_select")} />
          <MenuButton label="Nuzlocke" tone="danger" disabled />
          <MenuButton label="Battle Tower" tone="light" disabled />
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 4, flexWrap: "wrap", justifyContent: "center" }}>
          <MenuButton label="Pokedex" tone="dark" disabled />
          <MenuButton label="Achievements" tone="dark" disabled />
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <MenuButton label="Hall of Fame" tone="dark" disabled />
          <MenuButton label="Patch Notes" tone="dark" disabled />
          <MenuButton label="Settings" tone="dark" disabled />
        </div>

        <div
          className="poke-card"
          style={{
            marginTop: 8,
            padding: "10px 14px",
            maxWidth: 420,
            textAlign: "center",
            background: "rgba(239, 232, 203, 0.94)",
          }}
        >
          <p
            style={{
              fontFamily: "Courier New, monospace",
              fontSize: 11,
              color: "#334065",
              lineHeight: 1.5,
            }}
          >
            Build your Hoenn starter run, route through branching encounters,
            recover at Pokemon Centers, and climb toward the region&apos;s badge path.
          </p>
        </div>
      </div>
    </SkyBackground>
  );
}
