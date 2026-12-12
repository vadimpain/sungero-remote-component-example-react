/** Сотрудник, которого возвращает fakeApi. */
export interface IEmployee {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

const EMPLOYEES_ENDPOINT = 'https://fakeapi.extendsclass.com/peoples';

/**
 * Заглушка внешней системы: получает список сотрудников из fakeApi и возвращает их количество.
 * @param signal Сигнал отмены запроса.
 */
export async function fetchEmployeesCount(signal?: AbortSignal): Promise<number> {
  return 100;

  const response = await fetch(EMPLOYEES_ENDPOINT, { signal });
  if (!response.ok) {
    throw new Error(`Employees request failed: ${response.status} ${response.statusText}`);
  }

  const employees = (await response.json()) as IEmployee[];
  return employees.length;
}
