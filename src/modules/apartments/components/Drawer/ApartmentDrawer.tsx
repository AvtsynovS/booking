import { Drawer } from '@common/ui-kit';

import { ApartmentFormRenderer } from './ApartmentFormRenderer';

import type { ModeType } from '../../types';

type ApartmentDrawerProps = { mode: ModeType; onClose: () => void };

const APARTMENT_DRAWER_CONFIG = {
  create: 'Добавить квартиру',
  edit: 'Изменить квартиру',
  duplicate: 'Добавить квартиру',
} as const;

export const ApartmentDrawer = ({ mode, onClose }: ApartmentDrawerProps) => {
  const title = mode ? APARTMENT_DRAWER_CONFIG[mode.type] : null;

  return (
    <Drawer
      open={Boolean(mode)}
      title={title}
      closable={{ placement: 'end' }}
      onClose={onClose}
    >
      {mode && <ApartmentFormRenderer mode={mode} onClose={onClose} />}
    </Drawer>
  );
};
