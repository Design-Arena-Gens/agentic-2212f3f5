"use client";

import { useState } from 'react';

export default function AngularShowcase() {
  const [example, setExample] = useState<'todo'|'charts'>('todo');
  const src = example === 'todo'
    ? 'https://stackblitz.com/edit/angular-ivy-1wpyby?embed=1&file=src/app/app.component.ts&hideExplorer=1&hideNavigation=1'
    : 'https://stackblitz.com/edit/angular-ivy-9ulrfe?embed=1&file=src/app/app.component.ts&hideExplorer=1&hideNavigation=1';

  return (
    <div className="card" style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
        <strong>Angular Live Demo</strong>
        <div style={{ display: 'flex', gap: '.5rem' }}>
          <button className="btn" onClick={() => setExample('todo')}>Todo</button>
          <button className="btn" onClick={() => setExample('charts')}>Charts</button>
        </div>
      </div>
      <iframe title="Angular Demo" src={src} style={{ width: '100%', height: 420, border: 0, borderRadius: 12, background: 'white' }} />
    </div>
  );
}
