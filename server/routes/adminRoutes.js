const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const protect = require("../middleware/authMiddleware");

const Admin = require("../models/Admin");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(400).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: "1d"
  });

  res.json({ token });
});



// ================= GET ALL REGISTRATIONS =================
router.get("/registrations", protect, async (req, res) => {
  const registrations = await Registration.find().sort({ createdAt: -1 });
  res.json(registrations);
});

// ================= UPDATE STATUS =================
router.put("/status/:id", protect, async (req, res) => {
  const { status } = req.body;

  await Registration.findByIdAndUpdate(req.params.id, {
    paymentStatus: status
  });

  res.json({ message: "Status updated" });
});

// ================= DELETE REGISTRATION =================
router.delete("/:id", protect, async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

// ================= DASHBOARD STATS =================
router.get("/stats", protect, async (req, res) => {
  const { eventId, eventName } = req.query || {};
  const match = {};

  if (typeof eventId === "string" && mongoose.Types.ObjectId.isValid(eventId)) {
    match.eventId = new mongoose.Types.ObjectId(eventId);
  } else if (typeof eventName === "string" && eventName.trim()) {
    match.eventName = eventName.trim();
  }

  const totalTeams = await Registration.countDocuments(match);

  const totalPending = await Registration.countDocuments({
    ...match,
    paymentStatus: "PENDING"
  });

  const totalVerified = await Registration.countDocuments({
    ...match,
    paymentStatus: "VERIFIED"
  });

  const revenueAgg = await Registration.aggregate([
    { $match: { ...match, paymentStatus: "VERIFIED" } },
    { $group: { _id: null, totalRevenue: { $sum: { $ifNull: ["$amount", 0] } } } }
  ]);
  const totalRevenue = revenueAgg?.[0]?.totalRevenue || 0;

  res.json({
    totalTeams,
    totalPending,
    totalVerified,
    totalRevenue,
    filter: {
      eventId:
        typeof eventId === "string" && mongoose.Types.ObjectId.isValid(eventId)
          ? eventId
          : null,
      eventName: typeof eventName === "string" && eventName.trim() ? eventName.trim() : null
    }
  });
});

// ================= EVENTS (ADMIN CRUD) =================
router.get("/events", protect, async (req, res) => {
  const events = await Event.find().sort({ title: 1 });
  res.json(events);
});

router.post("/events", protect, async (req, res) => {
  const {
    title,
    slug,
    fee,
    maxTeamSize,
    departmentName,
    tagline,
    description,
    schedule,
    duration,
    location,
    date,
    time,
    venue,
    teamSize,
    rules,
    facultyCoordinator,
    studentCoordinator,
    coordinators,
    contact,
    upiId,
    upiQrUrl
  } = req.body || {};

  if (!String(title || "").trim()) {
    return res.status(400).json({ message: "title is required" });
  }
  if (!String(slug || "").trim()) {
    return res.status(400).json({ message: "slug is required" });
  }

  const newEvent = await Event.create({
    title: String(title).trim(),
    slug: String(slug).trim(),
    fee: Number(fee) || 0,
    maxTeamSize: Number(maxTeamSize) > 0 ? Number(maxTeamSize) : 1,
    departmentName: String(departmentName || ""),
    tagline: String(tagline || ""),
    description: String(description || ""),
    schedule: String(schedule || ""),
    duration: String(duration || ""),
    location: String(location || ""),
    date: String(date || ""),
    time: String(time || ""),
    venue: String(venue || ""),
    teamSize: String(teamSize || ""),
    rules: Array.isArray(rules) ? rules.map((r) => String(r).trim()).filter(Boolean) : [],
    facultyCoordinator: facultyCoordinator || undefined,
    studentCoordinator: studentCoordinator || undefined,
    coordinators: Array.isArray(coordinators) ? coordinators : [],
    contact: String(contact || ""),
    upiId: String(upiId || ""),
    upiQrUrl: String(upiQrUrl || "")
  });

  res.status(201).json(newEvent);
});

router.put("/events/:id", protect, async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }

  const update = { ...(req.body || {}) };
  if (Object.prototype.hasOwnProperty.call(update, "title")) update.title = String(update.title || "").trim();
  if (Object.prototype.hasOwnProperty.call(update, "slug")) update.slug = String(update.slug || "").trim();
  if (Object.prototype.hasOwnProperty.call(update, "fee")) update.fee = Number(update.fee) || 0;
  if (Object.prototype.hasOwnProperty.call(update, "maxTeamSize"))
    update.maxTeamSize = Number(update.maxTeamSize) > 0 ? Number(update.maxTeamSize) : 1;
  if (Object.prototype.hasOwnProperty.call(update, "rules"))
    update.rules = Array.isArray(update.rules)
      ? update.rules.map((r) => String(r).trim()).filter(Boolean)
      : [];

  const updated = await Event.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true
  });

  if (!updated) return res.status(404).json({ message: "Event not found" });
  res.json(updated);
});

router.delete("/events/:id", protect, async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }
  const deleted = await Event.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Event not found" });
  res.json({ message: "Deleted successfully" });
});

// ================= EXPORT VERIFIED TEAMS =================
router.get("/export", protect, async (req, res) => {
  const ExcelJS = require("exceljs");

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Verified Teams");

  // Columns
  worksheet.columns = [
    { header: "Team Name", key: "teamName", width: 25  },
    { header: "Event", key: "eventName", width: 25 },
    { header: "Leader Name", key: "leaderName", width: 25 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 15 },
    { header: "College", key: "college", width: 25 },
    { header: "Department", key: "department", width: 20 },
    { header: "Year", key: "year", width: 10 },
    { header: "Member Count", key: "memberCount", width: 14 },
    { header: "Member Details (Name / Email / Phone)", key: "memberDetails", width: 48 },
    { header: "Amount", key: "amount", width: 15 },
    { header: "UTR", key: "transactionId", width: 25 },
    { header: "Date & Time", key: "createdAt", width: 24 }
  ];

  const teams = await Registration.find({
    paymentStatus: "VERIFIED"
  });

  teams.forEach(team => {
    const createdAt = team?.createdAt
      ? new Date(team.createdAt).toLocaleString("en-IN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata"
        })
      : "";

    const detailsArr = Array.isArray(team?.teamMembersDetails) ? team.teamMembersDetails : [];
    const namesArr = Array.isArray(team?.teamMembers) ? team.teamMembers : [];

    const memberLines =
      detailsArr.length > 0
        ? detailsArr
            .map((m, idx) => {
              const name = typeof m?.name === "string" ? m.name.trim() : "";
              const email = typeof m?.email === "string" ? m.email.trim() : "";
              const phone = typeof m?.phone === "string" ? m.phone.trim() : "";
              const safe = (v) => (v ? v : "-");
              return `${idx + 2}) ${safe(name)} / ${safe(email)} / ${safe(phone)}`;
            })
            .join("\n")
        : namesArr.length > 0
          ? namesArr.map((n, idx) => `${idx + 2}) ${String(n).trim() || "-"}`).join("\n")
          : "";

    const memberCount = 1 + (detailsArr.length > 0 ? detailsArr.length : namesArr.length);

    const row = worksheet.addRow({
      teamName: team.teamName,
      eventName: team.eventName,
      leaderName: team.leaderName,
      memberCount,
      memberDetails: memberLines,
      email: team.email,
      phone: team.phone,
      college: team.college,
      department: team.department,
      year: team.year,
      amount: team.amount,
      transactionId: team.transactionId,
      createdAt
    });

    // Wrap long multi-line member details for readability
    row.getCell("memberDetails").alignment = { wrapText: true, vertical: "top" };
  });


  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=verified_teams.xlsx"
  );

  await workbook.xlsx.write(res);
  res.end();
});

module.exports = router;

