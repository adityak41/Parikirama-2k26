const mongoose = require("mongoose");

const memberDetailSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    college: { type: String, default: "" },
    department: { type: String, default: "" },
    year: { type: String, default: "" }
  },
  { _id: false }
);

const registrationSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  eventName: String,
  teamName: String,
  leaderName: String,
  email: String,
  phone: String,
  college: String,
  department: String,
  year: String,
  teamMembers: [String],
  teamMembersDetails: { type: [memberDetailSchema], default: [] },

  amount: Number,
  transactionId: { type: String, unique: true },
  screenshot: String,

  paymentStatus: {
    type: String,
    enum: ["PENDING", "VERIFIED", "REJECTED"],
    default: "PENDING"
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports =
  mongoose.models.Registration ||
  mongoose.model("Registration", registrationSchema);