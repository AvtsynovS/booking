import { Outlet } from 'react-router';

import styles from './AppLayout.module.scss';

type AppLayoutProps = {
  header: React.ReactNode;
  sidebar: React.ReactNode;
};

export const AppLayout = ({ header, sidebar }: AppLayoutProps) => {
  return (
    <div className={styles.appContainer}>
      {header && <header className={styles.appHeader}>{header}</header>}
      {sidebar && <aside className={styles.appSidebar}>{sidebar}</aside>}
      <main className={styles.appContent}>
        <Outlet />
      </main>
    </div>
  );
};
