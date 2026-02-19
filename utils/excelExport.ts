
import { School } from '../types';

declare const XLSX: any;

export const exportSchoolsToExcel = (schools: School[], fileName: string) => {
  if (typeof XLSX === 'undefined') {
    console.error("SheetJS library not found");
    return;
  }

  // Map to clean structure for Excel
  const data = schools.map(s => ({
    'School Name': s.name,
    'Address': s.address,
    'City': s.city,
    'Pincode': s.pincode,
    'Type': s.type,
    'Board': s.board,
    'Contact Number': s.phone,
    'Website': s.website,
    'Email': s.email
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Schools");

  // Generate and trigger download
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};
