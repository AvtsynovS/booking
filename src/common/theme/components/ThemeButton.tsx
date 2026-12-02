import { Button, Dropdown } from 'antd';

import { ThemeIcon } from '../assets';
import { SupportedTheme } from '../constants';
import { isSupportedTheme } from '../helpers/guards';
import { useTheme } from '../useTheme';

import type { MenuInfo } from '@common/types';

export const ThemeButton = () => {
  const { theme, onChangeTheme } = useTheme();

  const options = [
    { key: SupportedTheme.LIGHT, label: 'Светлая' },
    { key: SupportedTheme.DARK, label: 'Темная' },
  ];

  const handleClick = ({ key }: MenuInfo) => {
    if (isSupportedTheme(key)) onChangeTheme(key);
  };

  return (
    <Dropdown
      menu={{
        items: options,
        selectedKeys: [theme],
        onClick: handleClick,
      }}
      trigger={['click']}
    >
      <Button type="text" icon={<ThemeIcon />} />
    </Dropdown>
  );
};
