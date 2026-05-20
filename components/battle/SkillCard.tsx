"use client";
import type { Skill } from "@/lib/types";

const CAT_ICON: Record<string, string> = {
  attack: '⚔', defense: '🛡', status: '✦', heal: '♥',
};

interface Props {
  skill: Skill;
  selected?: boolean;
  disabled?: boolean;
  playerEnergy: number;
  onClick?: () => void;
}

export function SkillCard({ skill, selected, disabled, playerEnergy, onClick }: Props) {
  const noEnergy = playerEnergy < skill.energyCost;
  const onCD = skill.currentCooldown > 0;
  const isDisabled = disabled || noEnergy || onCD;

  return (
    <button
      onClick={isDisabled ? undefined : onClick}
      className="w-full text-left transition-all"
      style={{
        background: selected ? 'rgba(85,153,255,0.15)' : 'var(--surface)',
        border: `2px solid ${selected ? 'var(--accent2)' : isDisabled ? 'var(--border)' : 'var(--border)'}`,
        padding: '8px 10px',
        opacity: isDisabled ? 0.4 : 1,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        transform: selected ? 'scale(1.02)' : 'scale(1)',
        boxShadow: selected ? '0 0 12px rgba(85,153,255,0.3)' : 'none',
      }}
      onMouseEnter={e => { if (!isDisabled) e.currentTarget.style.borderColor = 'var(--accent2)'; }}
      onMouseLeave={e => { if (!isDisabled && !selected) e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <span style={{ fontSize: 12 }}>{CAT_ICON[skill.category]}</span>
          <span className="font-pixel text-[8px]" style={{ color: selected ? '#7eb8ff' : 'var(--text)' }}>
            {skill.name.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {onCD && (
            <span className="font-pixel text-[7px] px-1"
              style={{ background: 'var(--surface2)', color: 'var(--muted)' }}>
              CD{skill.currentCooldown}
            </span>
          )}
          <span className="font-pixel text-[8px] px-1.5 py-0.5"
            style={{ background: noEnergy ? 'rgba(255,85,85,0.2)' : 'var(--surface2)', color: noEnergy ? 'var(--accent)' : 'var(--gold)' }}>
            ⚡{skill.energyCost}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>{skill.description.slice(0, 40)}{skill.description.length > 40 ? '…' : ''}</span>
      </div>
      <div className="flex gap-2 mt-1">
        {skill.baseDamage && <span className="font-pixel text-[7px]" style={{ color: 'var(--accent)' }}>💥{skill.baseDamage}</span>}
        {skill.baseHeal && <span className="font-pixel text-[7px]" style={{ color: 'var(--green)' }}>♥{skill.baseHeal}</span>}
        {skill.shieldAmount && <span className="font-pixel text-[7px]" style={{ color: '#7cb9e8' }}>🛡{skill.shieldAmount}</span>}
        <span className={`type-${skill.pokemonType} font-pixel text-[6px] px-1 ml-auto`}>{skill.pokemonType.toUpperCase()}</span>
      </div>
    </button>
  );
}
