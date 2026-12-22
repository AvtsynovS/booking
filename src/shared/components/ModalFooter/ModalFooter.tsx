import { Button, Flex } from '@common/ui-kit';
import { spaces } from '@shared';

type ModalFooterProps = {
  cancelText: string;
  confirmText: string;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const ModalFooter = ({
  cancelText,
  confirmText,
  isLoading,
  onClose,
  onConfirm,
}: ModalFooterProps) => {
  return (
    <Flex gap={spaces.l} justify="flex-end">
      <Button disabled={isLoading} onClick={onClose}>
        {cancelText}
      </Button>
      <Button
        type="primary"
        danger
        disabled={isLoading}
        loading={isLoading}
        onClick={onConfirm}
      >
        {confirmText}
      </Button>
    </Flex>
  );
};
