import { useNavigate } from 'react-router-dom';

import { Menu } from '@common/ui-kit';

import { items } from './config/itemsMenu';
import styles from './MainMenu.module.scss';

import type { SelectInfo } from '@common/types';

type MainMenuProps = {
  collapsed?: boolean;
  handleSelect?: () => void;
};

export const MainMenu = ({ collapsed, handleSelect }: MainMenuProps) => {
  const navigate = useNavigate();

  const selectedKey = location.pathname;

  const onSelect = ({ key }: SelectInfo) => {
    navigate(`${key}`);
    handleSelect?.();
  };

  return (
    <Menu
      className={styles.menu}
      items={items}
      mode="inline"
      inlineCollapsed={collapsed}
      inlineIndent={12}
      selectedKeys={[selectedKey ?? 'bookings']}
      tooltip={collapsed ? { placement: 'right' } : false}
      onSelect={onSelect}
    />
  );
};
