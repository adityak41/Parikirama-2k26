const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Get single event by slug
router.get("/:slug", async (req, res) => {
  const event = await Event.findOne({ slug: req.params.slug });
  res.json(event);
});

module.exports = router;