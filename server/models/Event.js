const mongoose = require("mongoose");

const coordinatorSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    phone: { type: String, default: "" }
  },
  { _id: false }
);

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  fee: { type: Number, required: true },
  maxTeamSize: { type: Number, required: true },

  // Optional display fields (used on Event Detail page)
  departmentName: { type: String, default: "" },
  tagline: { type: String, default: "" },
  description: { type: String, default: "" },

  // Schedule/location (supports old keys too on client)
  schedule: { type: String, default: "" },
  duration: { type: String, default: "" },
  location: { type: String, default: "" },
  date: { type: String, default: "" },
  time: { type: String, default: "" },
  venue: { type: String, default: "" },

  // Team size shown on detail page (string to allow "1-3" etc.)
  teamSize: { type: String, default: "" },

  // Rules shown as bullet list
  rules: { type: [String], default: [] },

  // Separate coordinator blocks (faculty + student)
  facultyCoordinator: { type: coordinatorSchema, default: () => ({}) },
  studentCoordinator: { type: coordinatorSchema, default: () => ({}) },

  // Backward compatible generic coordinators list
  coordinators: { type: [coordinatorSchema], default: [] },
  contact: { type: String, default: "" },

  // Per–event payment configuration
  // fee is treated as "per head" amount; these fields let admin plug
  // in a coordinator-specific UPI ID and QR image URL used on the
  // registration/payment UI.
  upiId: { type: String, default: "" },
  upiQrUrl: { type: String, default: "" }
});

module.exports =
  mongoose.models.Event ||
  mongoose.model("Event", eventSchema);