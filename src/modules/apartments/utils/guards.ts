import { APARTMENT_ACTIONS } from '../constants/constants';

import type { ActionType } from '../types/types';

const actionsList: readonly string[] = APARTMENT_ACTIONS;

export const isActionType = (key: string): key is ActionType => {
  return actionsList.includes(key);
};
