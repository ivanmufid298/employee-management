import { Employee } from './employee.model';

export const employeeGroups = [
  'Finance', 'Engineering', 'Operations', 'Marketing', 'Sales',
  'Legal', 'Human Resources', 'Support', 'Product', 'Design',
];

const firstNames = [
  'Ani', 'Bima', 'Citra', 'Dimas', 'Eka',
  'Farah', 'Gilang', 'Hana', 'Indra', 'Jihan',
];

const lastNames = [
  'Putri', 'Pratama', 'Wijaya', 'Saputra', 'Lestari',
  'Santoso', 'Permata', 'Hidayat', 'Utama', 'Kusuma',
];

export function createEmployees(): Employee[] {
  const employees: Employee[] = [];

  for (const [firstIndex, firstName] of firstNames.entries()) {
    for (const [lastIndex, lastName] of lastNames.entries()) {
      const id = employees.length + 1;
      const username = `${firstName}.${lastName}`.toLowerCase();
      const groupIndex = (firstIndex + lastIndex) % employeeGroups.length;

      employees.push({
        id,
        username,
        firstName,
        lastName,
        email: `${username}@accinno.com`,
        birthDate: new Date(Date.UTC(2000 + firstIndex, lastIndex, 15)).toISOString(),
        basicSalary: 5_000_000 + lastIndex * 750_000,
        status: id % 5 === 0 ? 'Inactive' : 'Active',
        group: employeeGroups[groupIndex],
        description: '2026-01-01T00:00:00.000Z', // Tipenya datetime (?)
      });
    }
  }

  return employees;
}