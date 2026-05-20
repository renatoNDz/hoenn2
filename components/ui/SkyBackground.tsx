"use client";

export function SkyBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="sky-bg" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Clouds */}
      {[
        { left: '8%', top: '8%', w: 48, h: 16 },
        { left: '35%', top: '5%', w: 64, h: 20 },
        { left: '65%', top: '10%', w: 52, h: 16 },
        { left: '82%', top: '6%', w: 40, h: 14 },
        { left: '20%', top: '18%', w: 44, h: 14 },
      ].map((c, i) => (
        <div key={i} className="cloud" style={{ left: c.left, top: c.top, width: c.w, height: c.h }} />
      ))}

      {/* Grass top edge pixel line */}
      <div style={{
        position: 'absolute', bottom: '18%', left: 0, right: 0, height: 4,
        background: 'repeating-linear-gradient(90deg, #3d8a28 0px, #3d8a28 8px, #5aaa3a 8px, #5aaa3a 16px)',
      }} />

      {/* Trees left/right */}
      <div style={{ position: 'absolute', bottom: '17%', left: 0, width: '12%', height: '22%',
        background: 'repeating-linear-gradient(90deg, #2d6a2d 0px, #2d6a2d 8px, #3d8a28 8px, #3d8a28 16px)',
        borderRight: '4px solid #2d6a2d'
      }} />
      <div style={{ position: 'absolute', bottom: '17%', right: 0, width: '12%', height: '22%',
        background: 'repeating-linear-gradient(90deg, #3d8a28 0px, #3d8a28 8px, #2d6a2d 8px, #2d6a2d 16px)',
        borderLeft: '4px solid #2d6a2d'
      }} />

      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </div>
  );
}
