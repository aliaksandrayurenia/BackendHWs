export const warehouses = {
  main: {
    id: 'main',
    workingHours: { start: 8, end: 18 },
    minUnits: 10,
    maxUnits: 1000,
  },
  north: {
    id: 'north',
    workingHours: { start: 9, end: 17 },
    minUnits: 5,
    maxUnits: 500,
  },
}

export function getWarehouse(id) {
  return warehouses[id] ?? null
}
