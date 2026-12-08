import { Dropdown } from '@common/ui-kit';

import { MenuIcon } from '../../assets';

import type { DropdownProps } from '@common/types';

export const MenuDropdown = ({
  trigger = ['click'],
  ...props
}: DropdownProps) => {
  return (
    <Dropdown {...props} trigger={trigger}>
      <MenuIcon />
    </Dropdown>
  );
};
