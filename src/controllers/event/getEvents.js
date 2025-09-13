import prisma from "../../config/db.js";

export const getEvents = async (req, res) => {
  const events = await prisma.event.findMany({
    include: { seats: true, bookings: true },
  });

  // Add availableSeats to each event
  const updatedEvents = events.map((event) => ({
    ...event,
    availableSeats: event.seats.filter((seat) => !seat.isBooked),
  }));

  res.json(updatedEvents);
};
