"use client";
import type { StatusEffect } from "@/lib/types";

export function StatusBadges({ effects }: { effects: StatusEffect[] }) {
  if (!effects.length) return null;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {effects.map(e => (
        <span key={e.id} style={{
          fontFamily: 'Courier New, monospace', fontSize: 8,
          background: '#2a2a3a', color: '#f0f0f0', padding: '1px 4px',
          border: '1px solid #4a4a5a',
        }}>
          {e.icon}×{e.stacks}
        </span>
      ))}
    </div>
  );
}
