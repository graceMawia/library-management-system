export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number = 10,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const due = new Date(dueDate).setHours(0, 0, 0, 0);
  const returned = new Date(returnDate).setHours(0, 0, 0, 0);

  const daysLate = Math.max(
    0,
    Math.ceil((returned - due) / millisecondsPerDay),
  );

  return daysLate * ratePerDay;
}