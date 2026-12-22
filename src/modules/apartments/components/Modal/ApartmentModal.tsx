import { Flex, Modal, Typography } from '@common/ui-kit';
import { ArchiveIcon, spaces, TrashIcon } from '@shared';

import { ApartmentModalRenderer } from './ApartmentModalRenderer';

import type { ConfirmActionType } from '../../types';

const { Title } = Typography;

type ApartmentModalProps = { mode: ConfirmActionType; onClose: () => void };

// TODO (savtsynov) добавить красный цвет из темы для иконок
const APARTMENT_MODAL_CONFIG = {
  archive: {
    title: 'Архивировать квартиру',
    icon: <ArchiveIcon />,
  },
  delete: {
    title: 'Удалить квартиру',
    icon: <TrashIcon />,
  },
} as const;

export const ApartmentModal = ({ mode, onClose }: ApartmentModalProps) => {
  const config = mode ? APARTMENT_MODAL_CONFIG[mode.type] : null;

  return (
    <Modal
      open={Boolean(mode)}
      title={
        config && (
          <Flex align="center" gap={spaces.xs}>
            {config.icon}
            <Title level={4}>{config.title}</Title>
          </Flex>
        )
      }
      onCancel={onClose}
      footer={false}
    >
      {mode && <ApartmentModalRenderer mode={mode} onClose={onClose} />}
    </Modal>
  );
};
