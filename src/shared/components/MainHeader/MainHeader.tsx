import { useState } from 'react';

import { spaces } from '@common/constants';
import { ThemeButton } from '@common/theme';
import { Button, Flex } from '@common/ui-kit';

import { LogoutIcon } from '../../assets';
import styles from './MainHeader.module.scss';

export const MainHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Flex
      className={styles.mainHeader}
      gap={`${spaces.m}`}
      align="center"
      justify="flex-end"
    >
      {/* <LocalizationButton /> */}
      <ThemeButton />
      <Button type="text" icon={<LogoutIcon />} onClick={handleLogout} />
    </Flex>
  );
};
