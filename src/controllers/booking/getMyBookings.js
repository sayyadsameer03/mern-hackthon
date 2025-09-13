import prisma from "../../config/db.js";

export const getMyBookings = async (req, res) => {
  console.log("🔑 req.user:", req.user); // 👈 check token-decoded user
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user.id },
    include: { event: true, seats: true },
  });

  console.log("📦 Fetched bookings:", bookings); // 👈 check if empty before response

  res.json(bookings);
};
