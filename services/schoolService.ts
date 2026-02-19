
import { School, CityName, INDIAN_CITIES, SchoolBoard, SchoolType } from '../types';

// Deterministic mock data generator
const BOARDS: SchoolBoard[] = ['CBSE', 'ICSE', 'State Board', 'IB'];
const TYPES: SchoolType[] = ['Private', 'Govt', 'Semi-Govt'];
const SUFFIXES = ['Public School', 'International', 'Academy', 'High School', 'Grammar School', 'Montessori'];
const AREAS = ['Aliganj', 'Vasant Kunj', 'Andheri East', 'Koramangala', 'Adyar', 'Salt Lake', 'Banjara Hills', 'Kothrud', 'Navrangpura', 'Mansarovar'];

const generateMockSchools = (): School[] => {
  const schools: School[] = [];
  let idCounter = 1;

  INDIAN_CITIES.forEach((city) => {
    // Generate roughly 500 schools per city for a total of ~5000
    for (let i = 0; i < 500; i++) {
      const suffix = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];
      const area = AREAS[Math.floor(Math.random() * AREAS.length)];
      const board = BOARDS[Math.floor(Math.random() * BOARDS.length)];
      const type = TYPES[Math.floor(Math.random() * TYPES.length)];
      
      const schoolName = `${city} ${suffix} ${i + 1}`;
      
      schools.push({
        id: `SCH-${idCounter++}`,
        name: schoolName,
        address: `${i + 101}, ${area}, Near Main Market`,
        city: city,
        pincode: `${Math.floor(100000 + Math.random() * 900000)}`,
        type: type,
        board: board,
        phone: `0${Math.floor(10 + Math.random() * 90)}-${Math.floor(1000000 + Math.random() * 9000000)}`,
        website: `${schoolName.toLowerCase().replace(/\s+/g, '')}.edu.in`,
        email: `info@${schoolName.toLowerCase().replace(/\s+/g, '')}.edu.in`
      });
    }
  });

  return schools;
};

// Singleton data instance
let cachedSchools: School[] = [];

export const getSchools = async (city: CityName): Promise<School[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  if (cachedSchools.length === 0) {
    cachedSchools = generateMockSchools();
  }

  if (city === 'All Cities') {
    return cachedSchools;
  }
  
  return cachedSchools.filter(s => s.city === city);
};

export const getCityStats = () => {
  const stats = INDIAN_CITIES.map(city => ({
    name: city,
    count: 500 // In our mock data it's constant, but would be dynamic in real world
  }));
  return stats;
};
