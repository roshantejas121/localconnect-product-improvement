const prisma = require('../prismaClient');

exports.getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { dateTime: 'asc' }
    });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch community events' });
  }
};

exports.createEvent = async (req, res) => {
  const { title, description, dateTime, location, organizer } = req.body;

  if (!title?.trim() || !description?.trim() || !dateTime || !location?.trim() || !organizer?.trim()) {
    return res.status(400).json({ error: 'Title, description, date, location, and organizer are required' });
  }

  const parsedDate = new Date(dateTime);
  if (Number.isNaN(parsedDate.getTime())) {
    return res.status(400).json({ error: 'Please provide a valid event date and time' });
  }

  try {
    const event = await prisma.event.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        dateTime: parsedDate,
        location: location.trim(),
        organizer: organizer.trim()
      }
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create community event' });
  }
};
