import prisma from "../../config/db.js";

export const getAllBookings = async (req, res) => {
  const bookings = await prisma.booking.findMany({
    include: { user: true, event: true, seats: true },
  });

  res.json(bookings);
};
