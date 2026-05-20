"use client";
import { useGameStore } from "@/store/gameStore";
import type { Skill, Relic } from "@/lib/types";
import { SkyBackground } from "@/components/ui/SkyBackground";

const TYPE_COLOR: Record<string, string> = {
  fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
  psychic: '#f85888', dark: '#705848', rock: '#b8a038', dragon: '#7038f8',
  normal: '#a8a878', poison: '#a040a0', fighting: '#c03028', steel: '#7cb9e8',
  ghost: '#705898', ground: '#e0c068', ice: '#98d8d8', bug: '#a8b820',
  flying: '#a890f0', fairy: '#ee99ac',
};
const RARITY_COLOR: Record<string, string> = {
  common: '#a8a878', uncommon: '#6890f0', rare: '#a040a0', legendary: '#f0c020',
};

export function RewardScreen() {
  const { run, acceptGold, pickSkill, skipSkill, pickRelic, skipReward } = useGameStore();
  const rewards = run.pendingRewards;
  if (!rewards) return null;

  return (
    <SkyBackground>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px 20px', gap: 20 }}>
        <h2 style={{ fontFamily: 'Courier New, monospace', fontWeight: 900, fontSize: 22, color: '#f0c020', textShadow: '2px 2px 0 #a06010' }}>
          {rewards.type === 'boss' ? '🏆 BOSS DEFEATED!' : rewards.type === 'elite' ? '💀 ELITE DOWN!' : '⚔ VICTORY!'}
        </h2>

        {/* Gold */}
        <button onClick={rewards.gold > 0 ? acceptGold : undefined} className="poke-card poke-btn"
          style={{ padding: '12px 30px', display: 'flex', alignItems: 'center', gap: 12,
            opacity: rewards.gold === 0 ? 0.5 : 1, cursor: rewards.gold === 0 ? 'default' : 'pointer' }}>
          <span style={{ fontSize: 28 }}>💰</span>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontFamily: 'Courier New, monospace', fontSize: 10, color: '#5a5a7a' }}>GOLD REWARD</p>
            <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 900, fontSize: 20, color: '#f0c020' }}>
              {rewards.gold === 0 ? 'COLLECTED!' : `+${rewards.gold}G`}
            </p>
          </div>
        </button>

        {/* Relic */}
        {rewards.relicChoices.length > 0 && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 12, color: '#1a1a2e', marginBottom: 10 }}>ITEM FOUND!</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              {rewards.relicChoices.map(relic => (
                <button key={relic.id} onClick={() => pickRelic(relic)} className="poke-card poke-btn"
                  style={{ width: 140, padding: '12px 10px', textAlign: 'center',
                    border: `3px solid ${RARITY_COLOR[relic.rarity] ?? '#8a7a5a'}` }}>
                  <div style={{ fontSize: 36, marginBottom: 6 }}>{relic.icon}</div>
                  <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 11, color: '#1a1a2e', marginBottom: 4 }}>{relic.name}</p>
                  <span className="type-badge" style={{ background: RARITY_COLOR[relic.rarity] ?? '#a8a878', fontSize: 8 }}>{relic.rarity.toUpperCase()}</span>
                  <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#5a5a7a', marginTop: 6, lineHeight: 1.4 }}>{relic.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        <div style={{ width: '100%', maxWidth: 600 }}>
          <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 12, color: '#1a1a2e', marginBottom: 10, textAlign: 'center' }}>CHOOSE A MOVE:</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {rewards.skillChoices.map(skill => (
              <button key={skill.id} onClick={() => pickSkill(skill)} className="poke-card poke-btn"
                style={{ padding: '10px 8px', textAlign: 'left', border: '3px solid #8a7a5a' }}>
                <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 12, color: '#1a1a2e', marginBottom: 4 }}>{skill.name}</p>
                <div style={{ display: 'flex', gap: 4, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span className="type-badge" style={{ background: TYPE_COLOR[skill.pokemonType] ?? '#a8a878', fontSize: 8 }}>{skill.pokemonType.toUpperCase()}</span>
                  <span style={{ fontFamily: 'Courier New, monospace', fontSize: 9, background: '#2a2a3a', color: '#f0c020', padding: '1px 4px' }}>⚡{skill.energyCost}</span>
                  {skill.baseDamage && <span style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#c03028' }}>💥{skill.baseDamage}</span>}
                </div>
                <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#5a5a7a', lineHeight: 1.4 }}>{skill.description}</p>
              </button>
            ))}
          </div>
        </div>

        <button onClick={skipReward} className="poke-btn"
          style={{ background: '#2a2a3a', color: '#f0f0d0', padding: '8px 24px', fontSize: 12, border: '3px solid #111' }}>
          SKIP → CONTINUE
        </button>
      </div>
    </SkyBackground>
  );
}
