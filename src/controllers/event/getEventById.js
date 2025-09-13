import prisma from "../../config/db.js";

export const getEventById = async (req, res) => {
  const { id } = req.params;

  const event = await prisma.event.findUnique({
    where: { id },
    include: { seats: true, bookings: true },
  });

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  // Filter only available seats
  const availableSeats = event.seats.filter((seat) => !seat.isBooked);

  res.json({
    ...event,
    availableSeats, 
  });
};
