'use client';

import { useState } from 'react';
import IntroVideo from '@/components/IntroVideo';
import Digideck from '@/components/Digideck';

export default function Home() {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'presentation'

  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <Digideck />
      
      {phase === 'intro' && (
        <IntroVideo onComplete={() => setPhase('presentation')} />
      )}
    </main>
  );
}
