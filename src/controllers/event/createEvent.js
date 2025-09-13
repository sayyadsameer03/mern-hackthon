import prisma from "../../config/db.js";

export const createEvent = async (req, res) => {
  const { title, description, category, date, location, seats } = req.body;

  if (!title || !category || !date || !location || !seats) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const event = await prisma.event.create({
    data: {
      title,
      description,
      category,
      date: new Date(date),
      location,
      seats: {
        create: Array.from({ length: seats }, (_, i) => ({
          number: `S${i + 1}`,
        })),
      },
    },
    include: { seats: true },
  });

  res.status(201).json(event);
};
