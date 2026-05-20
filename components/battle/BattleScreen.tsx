"use client";
import { useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { SkyBackground } from "@/components/ui/SkyBackground";

const TYPE_COLOR: Record<string, string> = {
  fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
  psychic: '#f85888', dark: '#705848', rock: '#b8a038', ground: '#e0c068',
  dragon: '#7038f8', ghost: '#705898', fighting: '#c03028', poison: '#a040a0',
  normal: '#a8a878', steel: '#7cb9e8', ice: '#98d8d8', bug: '#a8b820',
  flying: '#a890f0', fairy: '#ee99ac',
};

const CAT_ICONS: Record<string, string> = { attack: '⚔', defense: '🛡', status: '✦', heal: '♥' };

export function BattleScreen() {
  const { run, useSkill, endPlayerTurn, selectSkill } = useGameStore();
  const battle = run.currentBattle;
  const [targetIdx, setTargetIdx] = useState(0);

  if (!battle) return null;

  const isPlayerTurn = battle.phase === "player_turn";
  const spriteId = run.character?.id === 'treecko' ? 252 : run.character?.id === 'torchic' ? 255 : 258;
  const backSprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${spriteId}.png`;
  const recentLogs = [...battle.log].reverse().slice(0, 5);

  const handleSkill = (skillId: string) => {
    if (!isPlayerTurn) return;
    const skill = battle.playerSkills.find(s => s.id === skillId);
    if (!skill) return;
    if (skill.target === "self" || skill.target === "all_enemies") {
      useSkill(skillId, 0);
    } else if (battle.selectedSkillId === skillId) {
      useSkill(skillId, targetIdx);
      selectSkill("");
    } else {
      selectSkill(skillId);
    }
  };

  const handleEnemy = (idx: number) => {
    setTargetIdx(idx);
    if (battle.selectedSkillId) {
      useSkill(battle.selectedSkillId, idx);
      selectSkill("");
    }
  };

  const playerHpPct = (battle.player.stats.hp / battle.player.stats.maxHp) * 100;
  const playerHpColor = playerHpPct > 50 ? '#48c048' : playerHpPct > 25 ? '#f8d030' : '#f04040';

  return (
    <SkyBackground>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 16, gap: 12 }}>

        {/* Battle arena */}
        <div className="poke-card" style={{
          width: '100%', maxWidth: 700,
          padding: '16px 20px',
          background: 'linear-gradient(180deg, #c8e8e8 0%, #d8f0d8 60%, #a8c8a8 100%)',
        }}>
          {/* Turn indicator */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 11, color: '#1a1a2e' }}>
              TURN {battle.turn}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {/* Energy orbs */}
              {Array.from({ length: battle.maxEnergy }).map((_, i) => (
                <div key={i} style={{
                  width: 14, height: 14, borderRadius: '50%',
                  background: i < battle.playerEnergy ? '#f0c020' : '#8a8a9a',
                  border: '2px solid #1a1a2e',
                  boxShadow: i < battle.playerEnergy ? '0 0 4px rgba(240,192,32,0.8)' : 'none',
                }} />
              ))}
              <span style={{ fontFamily: 'Courier New, monospace', fontSize: 10, color: '#1a1a2e', marginLeft: 4 }}>
                EP {battle.playerEnergy}/{battle.maxEnergy}
              </span>
            </div>
            <span style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 11,
              color: isPlayerTurn ? '#48c048' : '#f04040' }}>
              {isPlayerTurn ? '▶ YOUR TURN' : '⏳ ENEMY'}
            </span>
          </div>

          {/* Enemy side */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 20, marginBottom: 20, alignItems: 'flex-end' }}>
            {battle.enemies.map((enemy, idx) => {
              const isDead = enemy.stats.hp <= 0;
              const hpPct = (enemy.stats.hp / enemy.stats.maxHp) * 100;
              const hpCol = hpPct > 50 ? '#48c048' : hpPct > 25 ? '#f8d030' : '#f04040';
              const enemyNumId = enemy.spriteUrl.match(/\/(\d+)\.png/)?.[1] ?? '1';
              const isTarget = targetIdx === idx && !!battle.selectedSkillId && !isDead;

              return (
                <div key={enemy.id} onClick={() => !isDead && handleEnemy(idx)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4,
                    cursor: battle.selectedSkillId && !isDead ? 'crosshair' : 'default',
                    opacity: isDead ? 0.3 : 1,
                    transform: isTarget ? 'scale(1.08)' : 'scale(1)',
                    transition: 'transform 0.1s',
                    filter: isDead ? 'grayscale(1)' : 'none',
                  }}>
                  {/* Enemy HP info box */}
                  <div className="poke-card" style={{ padding: '4px 8px', minWidth: 120, textAlign: 'right' }}>
                    <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 11, color: '#1a1a2e' }}>
                      {enemy.name.toUpperCase()}
                    </p>
                    <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#5a5a7a' }}>Lv.{enemy.level}</p>
                    <div className="hp-bar-container" style={{ marginTop: 4 }}>
                      <div className="hp-bar-fill" style={{ width: `${hpPct}%`, background: hpCol, float: 'right' }} />
                    </div>
                    <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#5a5a7a', marginTop: 2 }}>
                      {enemy.stats.hp}/{enemy.stats.maxHp}
                    </p>
                    {/* Status effects */}
                    {enemy.statusEffects.length > 0 && (
                      <div style={{ display: 'flex', gap: 3, marginTop: 3, justifyContent: 'flex-end' }}>
                        {enemy.statusEffects.map(e => (
                          <span key={e.id} style={{ fontFamily: 'Courier New, monospace', fontSize: 8,
                            background: '#2a2a3a', color: '#f0f0f0', padding: '1px 3px' }}>
                            {e.icon}×{e.stacks}
                          </span>
                        ))}
                      </div>
                    )}
                    {/* Intent */}
                    {!isDead && (
                      <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#c03028', marginTop: 3 }}>
                        {enemy.nextAction.intent === 'attack' ? `⚔ ${enemy.nextAction.displayValue ?? '?'}` :
                         enemy.nextAction.intent === 'defend' ? '🛡 Guard' : '✦ Status'}
                      </p>
                    )}
                    {isTarget && <p style={{ fontFamily: 'Courier New, monospace', fontSize: 8, color: '#f04040' }}>▼ TARGET</p>}
                  </div>

                  {/* Sprite */}
                  {isDead ? (
                    <div style={{ width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>💨</div>
                  ) : (
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${enemyNumId}.png`}
                      alt={enemy.name}
                      style={{ width: 80, height: 80, imageRendering: 'pixelated' }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Divider / ground */}
          <div style={{ height: 3, background: 'repeating-linear-gradient(90deg, #a8c8a8, #a8c8a8 8px, #88a888 8px, #88a888 16px)', marginBottom: 12 }} />

          {/* Player side */}
          <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end', gap: 16 }}>
            {/* Back sprite */}
            <div style={{ position: 'relative' }}>
              {battle.player.shield > 0 && (
                <div style={{ position: 'absolute', top: -8, right: -8, background: '#6890f0', border: '2px solid #1a1a2e', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, zIndex: 1 }}>
                  🛡
                </div>
              )}
              <img
                src={backSprite}
                alt={battle.player.name}
                style={{ width: 80, height: 80, imageRendering: 'pixelated' }}
              />
            </div>

            {/* Player HP box */}
            <div className="poke-card" style={{ padding: '6px 10px', minWidth: 160 }}>
              <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 13, color: '#1a1a2e' }}>
                {battle.player.name.toUpperCase()}
              </p>
              <p style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#5a5a7a', marginBottom: 4 }}>
                Lv.{Math.floor(run.floor / 2) + 5}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                <span style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 10, color: '#48c048' }}>HP</span>
                <div className="hp-bar-container" style={{ flex: 1 }}>
                  <div className="hp-bar-fill" style={{ width: `${playerHpPct}%`, background: playerHpColor }} />
                </div>
              </div>
              <p style={{ fontFamily: 'Courier New, monospace', fontSize: 10, color: '#5a5a7a' }}>
                {battle.player.stats.hp}/{battle.player.stats.maxHp}
              </p>
              {battle.player.statusEffects.length > 0 && (
                <div style={{ display: 'flex', gap: 3, marginTop: 4, flexWrap: 'wrap' }}>
                  {battle.player.statusEffects.map(e => (
                    <span key={e.id} style={{ fontFamily: 'Courier New, monospace', fontSize: 8, background: '#2a2a3a', color: '#f0f0f0', padding: '1px 3px' }}>
                      {e.icon}×{e.stacks}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Battle log + Actions */}
        <div style={{ display: 'flex', gap: 12, width: '100%', maxWidth: 700 }}>

          {/* Log — left */}
          <div className="poke-card" style={{ flex: 1, padding: '10px 12px', minHeight: 90 }}>
            {recentLogs.map(log => (
              <p key={log.id} style={{
                fontFamily: 'Courier New, monospace', fontSize: 11,
                color: log.type === 'damage' ? '#c03028' : log.type === 'heal' ? '#3a8a3a' : log.type === 'status' ? '#7038f8' : '#1a1a2e',
                marginBottom: 3, lineHeight: 1.4,
              }}>{log.text}</p>
            ))}
          </div>

          {/* Buttons — right */}
          <div className="poke-card" style={{ width: 180, padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {['FIGHT', 'END TURN'].map((label, i) => (
              <button key={label} className="poke-btn"
                onClick={() => { if (i === 1 && isPlayerTurn) endPlayerTurn(); }}
                disabled={!isPlayerTurn}
                style={{
                  background: i === 0 ? '#f0f0d0' : '#c8c0a0',
                  color: '#1a1a2e', padding: '10px', fontSize: 13,
                  border: '3px solid #8a7a5a',
                  opacity: !isPlayerTurn ? 0.5 : 1,
                }}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills panel */}
        <div className="poke-card" style={{ width: '100%', maxWidth: 700, padding: 10 }}>
          <p style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 11, color: '#1a1a2e', marginBottom: 8 }}>
            {battle.selectedSkillId ? '▶ SELECT TARGET (click enemy above)' : 'CHOOSE A MOVE:'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8 }}>
            {battle.playerSkills.map(skill => {
              const noEnergy = battle.playerEnergy < skill.energyCost;
              const onCD = skill.currentCooldown > 0;
              const disabled = !isPlayerTurn || noEnergy || onCD;
              const selected = battle.selectedSkillId === skill.id;
              const typeColor = TYPE_COLOR[skill.pokemonType] ?? '#a8a878';

              return (
                <button key={skill.id} className="poke-btn"
                  onClick={() => !disabled && handleSkill(skill.id)}
                  style={{
                    background: selected ? '#c8e0ff' : '#f0f0d0',
                    color: '#1a1a2e', padding: '8px 10px',
                    border: `3px solid ${selected ? '#4060c0' : '#8a7a5a'}`,
                    opacity: disabled ? 0.45 : 1,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    textAlign: 'left',
                    boxShadow: selected ? '0 0 8px rgba(64,96,192,0.5), 3px 3px 0 rgba(0,0,0,0.3)' : '3px 3px 0 rgba(0,0,0,0.3)',
                  }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <span style={{ fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 12 }}>
                      {CAT_ICONS[skill.category]} {skill.name}
                    </span>
                    <div style={{ display: 'flex', gap: 3 }}>
                      {onCD && <span style={{ fontFamily: 'Courier New, monospace', fontSize: 8, background: '#8a8a9a', color: 'white', padding: '1px 3px' }}>CD{skill.currentCooldown}</span>}
                      <span style={{ fontFamily: 'Courier New, monospace', fontSize: 10, background: noEnergy ? '#c03028' : '#2a2a3a', color: '#f0c020', padding: '1px 4px' }}>⚡{skill.energyCost}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    <span className="type-badge" style={{ background: typeColor, fontSize: 9 }}>{skill.pokemonType}</span>
                    {skill.baseDamage && <span style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#c03028' }}>💥{skill.baseDamage}</span>}
                    {skill.baseHeal && <span style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#3a8a3a' }}>♥{skill.baseHeal}</span>}
                    {skill.shieldAmount && <span style={{ fontFamily: 'Courier New, monospace', fontSize: 9, color: '#4060c0' }}>🛡{skill.shieldAmount}</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SkyBackground>
  );
}
