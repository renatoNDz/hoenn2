"use client";
import type { Enemy } from "@/lib/types";
import { HPBar } from "@/components/ui/HPBar";

const INTENT: Record<string, { icon: string; color: string }> = {
  attack: { icon: '⚔', color: 'var(--accent)' },
  defend: { icon: '🛡', color: '#7cb9e8' },
  buff:   { icon: '↑', color: 'var(--gold)' },
  debuff: { icon: '☠', color: '#a040a0' },
  special:{ icon: '?', color: 'var(--muted)' },
};

interface Props {
  enemy: Enemy;
  selected?: boolean;
  canTarget?: boolean;
  onClick?: () => void;
}

export function EnemyCard({ enemy, selected, canTarget, onClick }: Props) {
  const dead = enemy.stats.hp <= 0;
  const intent = INTENT[enemy.nextAction.intent];
  // Use small pixel sprite
  const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
    enemy.spriteUrl.match(/\/(\d+)\.png/)?.[1] ?? '1'
  }.png`;

  return (
    <div
      onClick={dead ? undefined : onClick}
      className="flex flex-col items-center transition-all"
      style={{
        width: 110,
        padding: '12px 8px',
        background: dead ? 'transparent' : selected ? 'rgba(255,85,85,0.1)' : 'var(--surface)',
        border: `2px solid ${dead ? 'transparent' : selected ? 'var(--accent)' : canTarget ? 'rgba(255,85,85,0.4)' : 'var(--border)'}`,
        opacity: dead ? 0.3 : 1,
        cursor: canTarget && !dead ? 'crosshair' : 'default',
        transform: selected ? 'scale(1.05)' : 'scale(1)',
        boxShadow: selected ? '0 0 20px rgba(255,85,85,0.3)' : 'none',
      }}
    >
      {/* TARGET badge */}
      {selected && (
        <div className="font-pixel text-[7px] mb-1 px-2 py-0.5"
          style={{ background: 'var(--accent)', color: '#fff' }}>
          TARGET
        </div>
      )}

      {/* Sprite — small pixel */}
      <div className="relative mb-2">
        {dead ? (
          <div style={{ width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>💨</div>
        ) : (
          <img
            src={spriteUrl}
            alt={enemy.name}
            style={{ width: 64, height: 64, imageRendering: 'pixelated' }}
          />
        )}
      </div>

      {!dead && (
        <>
          {/* Name + level */}
          <p className="font-pixel text-[8px] mb-0.5 text-center" style={{ color: 'var(--text)' }}>
            {enemy.name.toUpperCase()}
          </p>
          <p className="font-pixel text-[6px] mb-2" style={{ color: 'var(--muted)' }}>
            Lv.{enemy.level}
          </p>

          {/* HP bar */}
          <div className="w-full mb-2">
            <HPBar combatant={enemy} size="sm" showName={false} showNumbers={false} />
            <p className="font-pixel text-[6px] text-right mt-0.5" style={{ color: 'var(--muted)' }}>
              {enemy.stats.hp}/{enemy.stats.maxHp}
            </p>
          </div>

          {/* Shield */}
          {enemy.shield > 0 && (
            <p className="font-pixel text-[7px] mb-1" style={{ color: '#7cb9e8' }}>🛡 {enemy.shield}</p>
          )}

          {/* Status effects */}
          {enemy.statusEffects.length > 0 && (
            <div className="flex flex-wrap gap-1 justify-center mb-2">
              {enemy.statusEffects.map(e => (
                <span key={e.id} className="font-pixel text-[6px] px-1"
                  style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                  {e.icon}×{e.stacks}
                </span>
              ))}
            </div>
          )}

          {/* Intent */}
          <div className="flex items-center gap-1 font-pixel text-[7px]" style={{ color: intent.color }}>
            <span>{intent.icon}</span>
            {enemy.nextAction.displayValue && <span>{enemy.nextAction.displayValue}</span>}
          </div>
        </>
      )}
    </div>
  );
}
