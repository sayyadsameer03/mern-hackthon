import prisma from "../../config/db.js";

export const updateEvent = async (req, res) => {
  const { id } = req.params;
  const { title, description, category, date, location } = req.body;

  try {
    const event = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        category,
        date: date ? new Date(date) : undefined,
        location,
      },
      include: { seats: true },
    });

    res.json(event);
  } catch (error) {
    res.status(404).json({ message: "Event not found" });
  }
};
