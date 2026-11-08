import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const fiction = await prisma.genre.upsert({
    where: { slug: 'fiction' },
    update: { name: 'Fiction' },
    create: { name: 'Fiction', slug: 'fiction' },
  });

  const fantasy = await prisma.genre.upsert({
    where: { slug: 'fantasy' },
    update: { name: 'Fantasy' },
    create: { name: 'Fantasy', slug: 'fantasy' },
  });

  const mystery = await prisma.genre.upsert({
    where: { slug: 'mystery' },
    update: { name: 'Mystery' },
    create: { name: 'Mystery', slug: 'mystery' },
  });

  const science = await prisma.genre.upsert({
    where: { slug: 'science' },
    update: { name: 'Science' },
    create: { name: 'Science', slug: 'science' },
  });

  const books = [
    { title: 'Lanterns Along the River', author: 'Sofia Mensah', isbn: '9781000000001', totalCopies: 3, availableCopies: 3, genreId: fiction.id },
    { title: 'The Blue Bicycle', author: 'Peter Njoroge', isbn: '9781000000002', totalCopies: 2, availableCopies: 2, genreId: fiction.id },
    { title: 'A House Made of Rain', author: 'Nia Okafor', isbn: '9781000000003', totalCopies: 4, availableCopies: 4, genreId: fiction.id },
    { title: 'Notes from the Old Station', author: 'Grace Wambui', isbn: '9781000000004', totalCopies: 3, availableCopies: 3, genreId: fiction.id },
    { title: 'The Copperwood Crown', author: 'Amina Kato', isbn: '9781000000005', totalCopies: 3, availableCopies: 3, genreId: fantasy.id },
    { title: 'Islands Beneath the Stars', author: 'T. J. Mbeki', isbn: '9781000000006', totalCopies: 2, availableCopies: 2, genreId: fantasy.id },
    { title: 'The Windkeeper’s Promise', author: 'Leah Kamau', isbn: '9781000000007', totalCopies: 5, availableCopies: 5, genreId: fantasy.id },
    { title: 'A Door in the Baobab', author: 'Mosi Adeyemi', isbn: '9781000000008', totalCopies: 3, availableCopies: 3, genreId: fantasy.id },
    { title: 'The Missing Photograph', author: 'Daniel Otieno', isbn: '9781000000009', totalCopies: 2, availableCopies: 2, genreId: mystery.id },
    { title: 'Midnight at Kilele House', author: 'W. N. Achieng', isbn: '9781000000010', totalCopies: 3, availableCopies: 3, genreId: mystery.id },
    { title: 'The Case of the Brass Compass', author: 'Ruth Muriuki', isbn: '9781000000011', totalCopies: 4, availableCopies: 4, genreId: mystery.id },
    { title: 'Shadows over Mombasa Road', author: 'Isaac Barasa', isbn: '9781000000012', totalCopies: 2, availableCopies: 2, genreId: mystery.id },
    { title: 'The Mathematics of Monsoons', author: 'Dr. Farah Ali', isbn: '9781000000013', totalCopies: 2, availableCopies: 2, genreId: science.id },
    { title: 'A Field Guide to Tiny Planets', author: 'Kevin Mwangi', isbn: '9781000000014', totalCopies: 4, availableCopies: 4, genreId: science.id },
    { title: 'Inside the Forest Canopy', author: 'Lillian Kiptoo', isbn: '9781000000015', totalCopies: 3, availableCopies: 3, genreId: science.id },
    { title: 'The Ocean’s Hidden Signals', author: 'Samira Noor', isbn: '9781000000016', totalCopies: 2, availableCopies: 2, genreId: science.id },
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: book,
      create: book,
    });
  }

  console.log(`Seeded ${books.length} books across 4 genres.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
