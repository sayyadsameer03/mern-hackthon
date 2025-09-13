import prisma from "../../config/db.js";

export const deleteEvent = async (req, res) => {
  const { id } = req.params;

  await prisma.seat.deleteMany({ where: { eventId: id } });
  await prisma.booking.deleteMany({ where: { eventId: id } });

  await prisma.event.delete({ where: { id } });

  res.json({ message: "Event deleted successfully" });
};

