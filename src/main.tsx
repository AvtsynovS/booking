import { createRoot } from 'react-dom/client';

import { CoreProviders } from '@app';

import { AppContent } from './AppContent';

import './reset.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <CoreProviders>
    <AppContent />
  </CoreProviders>,
);
