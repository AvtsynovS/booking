import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import clsx from 'clsx';

import { spaces } from '@common/constants';
import { Button, Flex, Layout, Typography } from '@common/ui-kit';

import { ChevronLeftIcon, ChevronRightIcon } from '../../assets';
import { useDevice } from '../../hooks';
import { MainMenu } from './MainMenu/MainMenu';
import styles from './MainSidebar.module.scss';

const { Sider } = Layout;
const { Title, Text } = Typography;

export const MainSidebar = () => {
  const navigate = useNavigate();
  const { isTabletDown } = useDevice();

  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  useEffect(() => {
    setCollapsed(isTabletDown);
  }, [isTabletDown]);

  return (
    <Sider
      className={styles.sider}
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={240}
      collapsedWidth={64}
    >
      <Flex
        className={clsx(styles.toggleWrapper, {
          [styles.collapsed]: collapsed,
        })}
        align="center"
      >
        <Title
          className={clsx(styles.title, {
            [styles.collapsed]: collapsed,
          })}
          level={5}
        >
          <Flex
            className={styles.brand}
            align="center"
            gap={spaces.xs}
            onClick={() => navigate('/')}
          >
            <img src={''} alt="Brand" />
            <Text strong>Меню</Text>
          </Flex>
        </Title>
        <Button
          type="text"
          size="small"
          onClick={toggleCollapsed}
          icon={collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        />
      </Flex>
      <MainMenu collapsed={collapsed} />
    </Sider>
  );
};
