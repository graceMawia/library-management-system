import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when a book is returned on time', () => {
    const dueDate = new Date(2026, 11, 10);
    const returnDate = new Date(2026, 11, 10);

    expect(calculateFine(dueDate, returnDate, 10)).toBe(0);
  });

  it('calculates the fine for a late return', () => {
    const dueDate = new Date(2026, 11, 10);
    const returnDate = new Date(2026, 11, 13);

    expect(calculateFine(dueDate, returnDate, 10)).toBe(30);
  });
});