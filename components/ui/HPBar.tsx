"use client";
import type { Combatant } from "@/lib/types";

interface Props {
  combatant: Combatant;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  showNumbers?: boolean;
}

export function HPBar({ combatant, size = "md", showName = true, showNumbers = true }: Props) {
  const { stats, shield, name } = combatant;
  const pct = Math.max(0, (stats.hp / stats.maxHp) * 100);
  const hpColor = pct > 50 ? 'var(--green)' : pct > 25 ? '#ffd700' : 'var(--accent)';
  const h = size === 'sm' ? 6 : size === 'lg' ? 10 : 8;

  return (
    <div className="w-full">
      {showName && (
        <div className="flex justify-between items-center mb-1">
          <span className="font-pixel text-[8px]" style={{ color: 'var(--text)' }}>{name.toUpperCase()}</span>
          {showNumbers && (
            <span className="font-pixel text-[7px]" style={{ color: 'var(--muted)' }}>
              {stats.hp}/{stats.maxHp}
            </span>
          )}
        </div>
      )}
      <div style={{ height: h, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${pct}%`, background: hpColor, boxShadow: `0 0 6px ${hpColor}` }}
        />
      </div>
      {shield > 0 && (
        <div className="flex items-center gap-1 mt-1">
          <span className="font-pixel text-[7px]" style={{ color: '#7cb9e8' }}>🛡 {shield}</span>
        </div>
      )}
    </div>
  );
}
