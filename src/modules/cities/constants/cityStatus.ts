import type { CityStatus } from '../types/mockTypes';

type TagType = { color: string; label: string };

export const cityStatus: Record<CityStatus, TagType> = {
  low: { label: 'Низкий', color: 'orange' },
  medium: { label: 'Нормальный', color: 'blue' },
  high: { label: 'Высокий', color: 'green' },
  peak: { label: 'Сезон', color: 'purple' },
};
