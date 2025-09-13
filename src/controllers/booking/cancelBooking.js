import prisma from "../../config/db.js";

export const cancelBooking = async (req, res) => {
  const { id } = req.params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { seats: true },
  });

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (booking.userId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized to cancel this booking" });
  }

  // Free the seats
  await prisma.seat.updateMany({
    where: { id: { in: booking.seats.map((seat) => seat.id) } },
    data: { isBooked: false },
  });

  // Delete booking
  await prisma.booking.delete({ where: { id } });

  res.json({ message: "Booking cancelled successfully" });
};
