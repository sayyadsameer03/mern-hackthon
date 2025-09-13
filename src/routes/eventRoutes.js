import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";

import { createEvent } from "../controllers/event/createEvent.js";
import { getEvents } from "../controllers/event/getEvents.js";
import { getEventById } from "../controllers/event/getEventById.js";
import { updateEvent } from "../controllers/event/updateEvent.js";
import { deleteEvent } from "../controllers/event/deleteEvent.js";

const router = express.Router();

// Public routes
router.get("/", getEvents);
router.get("/:id", getEventById);

// Admin-only routes
router.post("/", protect, admin, createEvent);
router.put("/:id", protect, admin, updateEvent);
router.delete("/:id", protect, admin, deleteEvent);

export default router;
