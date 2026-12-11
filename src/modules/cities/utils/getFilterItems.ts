import type { ICity } from '../types/mockTypes';

export const getFilterItems = (cities: ICity[]) =>
  cities.map(({ id, code, name }) => ({ id, value: code, label: name }));
