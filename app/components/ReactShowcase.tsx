"use client";

import { useEffect, useMemo, useState } from 'react';

function useTheme() {
  const [theme, setTheme] = useState<'dark'|'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (localStorage.getItem('theme') as 'dark'|'light') || 'dark';
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme); }, [theme]);
  return { theme, setTheme };
}

export default function ReactShowcase() {
  const { theme, setTheme } = useTheme();
  const [count, setCount] = useState(0);
  const fib = useMemo(() => {
    const f = [0,1];
    for (let i=2;i<12;i++) f[i]=f[i-1]+f[i-2];
    return f;
  }, [count]);

  return (
    <div className="card" style={{ padding: '1rem' }}>
      <strong style={{ display: 'block', marginBottom: '.5rem' }}>React Interactive Widget</strong>
      <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.5rem' }}>
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Toggle Theme</button>
        <button className="btn" onClick={() => setCount((c) => c + 1)}>Recompute</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '.5rem' }}>
        {fib.map((n, idx) => (
          <div key={idx} className="card" style={{ padding: '.5rem', textAlign: 'center' }}>{n}</div>
        ))}
      </div>
    </div>
  );
}
