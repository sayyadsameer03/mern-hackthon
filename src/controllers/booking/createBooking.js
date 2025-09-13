import prisma from "../../config/db.js";

export const createBooking = async (req, res) => {
  const { eventId, seats } = req.body;

  if (!eventId || !seats || seats.length === 0) {
    return res.status(400).json({ message: "Event ID and seats are required" });
  }

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: { seats: true },
  });

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const availableSeats = event.seats.filter(
    (seat) => !seat.isBooked && seats.includes(seat.number)
  );

  if (availableSeats.length !== seats.length) {
    return res.status(400).json({ message: "Some seats are already booked" });
  }

  // Create booking
  const booking = await prisma.booking.create({
    data: {
      userId: req.user.id,
      eventId,
      seats: {
        connect: availableSeats.map((seat) => ({ id: seat.id })),
      },
    },
    include: { seats: true, event: true },
  });

  // Mark seats as booked
  await prisma.seat.updateMany({
    where: { id: { in: availableSeats.map((seat) => seat.id) } },
    data: { isBooked: true },
  });

  res.status(201).json(booking);
};
