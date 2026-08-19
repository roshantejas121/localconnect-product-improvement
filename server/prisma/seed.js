const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  await prisma.post.createMany({
    data: [
      { content: 'Garage sale announcement - This Saturday at 123 Maple St!' },
      { content: 'Lost dog notice - Golden Retriever named "Buddy" last seen near the park.' },
      { content: 'Community meeting - Tuesday at 7 PM in the community center.' }
    ]
  });

  await prisma.issue.createMany({
    data: [
      { title: 'Broken streetlight', description: 'Corner of 4th and Oak is pitch black.' },
      { title: 'Garbage overflow', description: "Park bins haven't been emptied in a week." }
    ]
  });

  await prisma.event.createMany({
    data: [
      {
        title: 'Maple Street cleanup',
        description: 'Bring gloves and help tidy the park entrance and surrounding sidewalks.',
        dateTime: new Date('2026-09-05T09:00:00.000Z'),
        location: 'Maple Street Park',
        organizer: 'Community volunteers'
      },
      {
        title: 'Neighborhood association meeting',
        description: 'Discuss traffic safety and the next community improvement priorities.',
        dateTime: new Date('2026-09-10T18:30:00.000Z'),
        location: 'LocalConnect Community Center',
        organizer: 'Maple Street Association'
      }
    ]
  });

  await prisma.recommendation.createMany({
    data: [
      {
        name: 'Green Leaf Repairs',
        category: 'Bicycle repair',
        description: 'Friendly, reliable repairs with quick turnaround for everyday bikes.',
        address: '18 Oak Avenue'
      },
      {
        name: 'Sunrise Bakery',
        category: 'Bakery',
        description: 'A neighborhood favorite for fresh bread and early-morning coffee.',
        address: '4 Cedar Lane'
      }
    ]
  });

  console.log('Seeding completed!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
