import './index.css';
import { requestExpandedMode } from '@devvit/web/client';
import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')!).render(<main className="splash">
 <div className="mark" aria-hidden="true">◷</div>
 <p className="eyebrow">DAILY CASE FILE</p><h1>The Missing<br/>Minute</h1>
 <p>Three clues. Four times. One verdict.</p>
 <button className="primary" onClick={e=>requestExpandedMode(e.nativeEvent,'game')}>Open today’s case</button>
</main>);
