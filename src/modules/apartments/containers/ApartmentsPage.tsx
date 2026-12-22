import { useCallback, useState } from 'react';

import { Button, Flex } from '@common/ui-kit';
import { PageHeader, PlusIcon, spaces } from '@shared';

import { ApartmentsContent } from '../components/ApartmentsContent/ApartmentsContent';
import { ApartmentsStatistics } from '../components/ApartmentsStatistics/ApartmentsStatistics';
import { DataToolbar } from '../components/DataToolbar/DataToolbar';
import { ApartmentDrawer } from '../components/Drawer/ApartmentDrawer';
import { ApartmentModal } from '../components/Modal/ApartmentModal';

import type {
  ApartmentActionType,
  ConfirmActionType,
  ModeType,
} from '../types';

export const ApartmentsPage = () => {
  const [drawerMode, setDrawerMode] = useState<ModeType>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmActionType>(null);

  const onCloseDrawer = () => setDrawerMode(null);
  const onCloseModal = () => setConfirmAction(null);

  const onApartmentActions = useCallback((action: ApartmentActionType) => {
    switch (action.type) {
      case 'info':
        // TODO (savtsynov) navigate to ApartmentPage
        break;
      case 'create':
        setDrawerMode({ type: 'create' });
        break;
      case 'edit':
        setDrawerMode({ type: 'edit', id: action.id });
        break;
      case 'duplicate':
        setDrawerMode({ type: 'duplicate', id: action.id });
        break;
      case 'archive':
        setConfirmAction({ type: 'archive', id: action.id, name: action.name });
        break;
      case 'delete':
        setConfirmAction({ type: 'delete', id: action.id, name: action.name });
        break;
      default:
        break;
    }
  }, []);

  console.log('confirmAction', confirmAction);

  return (
    <Flex vertical gap={spaces.l}>
      <PageHeader
        title="Квартиры"
        description="Управление базой квартир"
        actions={
          <Button
            type="primary"
            icon={<PlusIcon />}
            onClick={() => onApartmentActions({ type: 'create' })}
          >
            Добавить квартиру
          </Button>
        }
      />
      <ApartmentsStatistics />
      <DataToolbar />
      <ApartmentsContent onActions={onApartmentActions} />

      <ApartmentDrawer mode={drawerMode} onClose={onCloseDrawer} />
      <ApartmentModal mode={confirmAction} onClose={onCloseModal} />
    </Flex>
  );
};
