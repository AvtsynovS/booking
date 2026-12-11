import { createRoot } from 'react-dom/client';

import { CoreProviders } from '@app';

import { AppRouter } from './AppRouter';

import './reset.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <CoreProviders>
    <AppRouter />
  </CoreProviders>,
);
