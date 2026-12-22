export type ApartmentActionType =
  | { type: 'create' }
  | { id: string; type: 'info' }
  | { id: string; type: 'edit' }
  | { id: string; type: 'duplicate' }
  | { id: string; name: string; type: 'archive' }
  | { id: string; name: string; type: 'delete' };

export type ModeType = Extract<
  ApartmentActionType,
  { type: 'create' | 'edit' | 'duplicate' }
> | null;

export type ConfirmActionType = Extract<
  ApartmentActionType,
  { type: 'archive' | 'delete' }
> | null;
