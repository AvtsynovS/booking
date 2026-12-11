export interface ICity {
  apartmentsCount: number;
  avgPrice: number;
  bookingsCount: number;
  code: CityCode;
  id: number;
  name: string;
  status: CityStatus;
}

export type CityCode = 'MSK' | 'VRN' | 'SPB' | 'NSK' | 'SOC' | 'SEV';
export type CityStatus = 'medium' | 'high' | 'peak' | 'low';
