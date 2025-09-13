import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";

import { createBooking } from "../controllers/booking/createBooking.js";
import { cancelBooking } from "../controllers/booking/cancelBooking.js";
import { getBookingById } from "../controllers/booking/getBookingById.js";
import { getMyBookings } from "../controllers/booking/getMyBookings.js";
import { getAllBookings } from "../controllers/booking/getAllBookings.js";

const router = express.Router();

// User routes
router.post("/", protect, createBooking);          // Create booking
router.delete("/:id", protect, cancelBooking);     // Cancel booking
router.get("/:id", protect, getBookingById);       // Get booking by ID
router.get("/my", protect, getMyBookings);         // Get my bookings

// Admin routes
router.get("/", protect, admin, getAllBookings);   // Get all bookings

export default router;

