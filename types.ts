
export type SchoolBoard = 'CBSE' | 'ICSE' | 'State Board' | 'IB' | 'IGCSE';
export type SchoolType = 'Private' | 'Govt' | 'Semi-Govt';

export interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  pincode: string;
  type: SchoolType;
  board: SchoolBoard;
  phone: string;
  website: string;
  email: string;
}

export interface CityData {
  name: string;
  count: number;
}

export const INDIAN_CITIES = [
  'Lucknow',
  'Delhi',
  'Mumbai',
  'Bangalore',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur'
] as const;

export type CityName = typeof INDIAN_CITIES[number] | 'All Cities';
