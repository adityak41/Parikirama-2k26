// const express = require("express");
// const router = express.Router();
// const upload = require("../config/multer");
// const Event = require("../models/Event");
// const Registration = require("../models/Registration");

// // CREATE REGISTRATION
// router.post("/", upload.single("screenshot"), async (req, res) => {
//   try {
//     const {
//       slug,
//       teamName,
//       leaderName,
//       email,
//       phone,
//       college,
//       department,
//       year,
//       teamMembers,
//       transactionId
//     } = req.body;

//     const event = await Event.findOne({ slug });
//     if (!event) {
//       return res.status(404).json({ message: "Event not found" });
//     }

//     // Check duplicate UTR
//     const existingUTR = await Registration.findOne({ transactionId });
//     if (existingUTR) {
//       return res.status(400).json({ message: "Transaction ID already used" });
//     }

//     if (!req.file) {
//       return res.status(400).json({ message: "Screenshot required" });
//     }

//     const newRegistration = new Registration({
//       eventId: event._id,
//       eventName: event.title,
//       teamName,
//       leaderName,
//       email,
//       phone,
//       college,
//       department,
//       year,
//       teamMembers: JSON.parse(teamMembers),
//       amount: event.fee,
//       transactionId,
//       screenshot: req.file.path,
//       paymentStatus: "PENDING"
//     });

//     await newRegistration.save();

//     res.json({ message: "Registration submitted successfully" });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Registration failed" });
//   }
// });

// module.exports = router;





const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// CREATE FULL COMPETITION REGISTRATION
router.post("/", upload.single("screenshot"), async (req, res) => {
  try {
    const {
      slug,
      teamName,
      leaderName,
      email,
      phone,
      college,
      department,
      year,
      teamMembers,
      teamMembersDetails,
      transactionId
    } = req.body;

    const fieldErrors = {};
    const addError = (key, msg) => {
      if (!key || !msg) return;
      if (!fieldErrors[key]) fieldErrors[key] = msg;
    };

    const norm = (v) => (typeof v === "string" ? v.trim() : "");
    const emailStr = norm(email);
    const phoneStr = norm(phone);
    const transactionIdStr = norm(transactionId);
    const teamNameStr = norm(teamName);
    const leaderNameStr = norm(leaderName);
    const collegeStr = norm(college);
    const departmentStr = norm(department);
    const yearStr = norm(year);

    if (!norm(slug)) addError("slug", "Missing event identifier. Please try again.");
    if (!teamNameStr) addError("teamName", "Team name is required.");
    if (!leaderNameStr) addError("leaderName", "Leader name is required.");
    if (!emailStr) addError("email", "Leader email is required.");
    if (emailStr && !/^\S+@\S+\.\S+$/.test(emailStr))
      addError("email", "Please enter a valid email address.");
    if (!phoneStr) addError("phone", "Leader phone number is required.");
    if (phoneStr && !/^\d{10}$/.test(phoneStr))
      addError("phone", "Phone number must be exactly 10 digits.");
    if (!collegeStr) addError("college", "College name is required.");
    if (!departmentStr) addError("department", "Department is required.");
    if (!yearStr) addError("year", "Year is required.");
    if (!transactionIdStr) addError("transactionId", "Transaction/UTR is required.");
    if (transactionIdStr && transactionIdStr.length < 8)
      addError("transactionId", "Transaction/UTR seems too short.");
    if (!req.file) addError("screenshot", "Payment screenshot is required.");

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        message: "Please fix the highlighted fields and try again.",
        fieldErrors
      });
    }

    const event = await Event.findOne({ slug });
    if (!event) {
      return res.status(404).json({
        message: "Event not found. Please refresh and try again.",
        fieldErrors: { slug: "Event not found." }
      });
    }

    // Prevent same team registering multiple times for the SAME event,
    // while still allowing them to register for other events.
    if (teamName) {
      const existingTeamForEvent = await Registration.findOne({
        eventId: event._id,
        teamName
      });
      if (existingTeamForEvent) {
        return res
          .status(400)
          .json({
            message: "This team is already registered for this event.",
            fieldErrors: { teamName: "This team is already registered for this event." }
          });
      }
    }

    const existingUTR = await Registration.findOne({ transactionId });
    if (existingUTR) {
      return res.status(400).json({
        message: "This transaction/UTR is already used.",
        fieldErrors: { transactionId: "This transaction/UTR is already used." }
      });
    }

    const safeParseJson = (value, fallback) => {
      if (typeof value !== "string" || value.trim().length === 0) return fallback;
      try {
        return JSON.parse(value);
      } catch {
        return fallback;
      }
    };

    const parsedTeamMembers = safeParseJson(teamMembers, []);
    const parsedTeamMembersDetails = safeParseJson(teamMembersDetails, []);

    const normalizeDetails = (arr) =>
      Array.isArray(arr)
        ? arr
            .map((m) => ({
              name: typeof m?.name === "string" ? m.name.trim() : "",
              email: typeof m?.email === "string" ? m.email.trim() : "",
              phone: typeof m?.phone === "string" ? m.phone.trim() : "",
              college: typeof m?.college === "string" ? m.college.trim() : "",
              department:
                typeof m?.department === "string" ? m.department.trim() : "",
              year: typeof m?.year === "string" ? m.year.trim() : ""
            }))
            .filter((m) => m.name || m.email || m.phone || m.college || m.department || m.year)
        : [];

    const cleanedDetails = normalizeDetails(parsedTeamMembersDetails);
    const cleanedNamesFromDetails = cleanedDetails
      .map((m) => m.name)
      .filter(Boolean);

    const cleanedNamesFromTeamMembers = Array.isArray(parsedTeamMembers)
      ? parsedTeamMembers
          .map((m) => (typeof m === "string" ? m.trim() : ""))
          .filter(Boolean)
      : [];

    // Derive team member names and count
    const finalTeamMembers =
      cleanedNamesFromDetails.length > 0
        ? cleanedNamesFromDetails
        : cleanedNamesFromTeamMembers;

    const participantsCount =
      1 + // leader
      (Array.isArray(finalTeamMembers) ? finalTeamMembers.length : 0);

    const calculatedAmount = (Number(event.fee) || 0) * participantsCount;

    const newRegistration = new Registration({
      eventId: event._id,
      eventName: event.title,
      teamName: teamNameStr,
      leaderName: leaderNameStr,
      email: emailStr,
      phone: phoneStr,
      college: collegeStr,
      department: departmentStr,
      year: yearStr,
      teamMembers: finalTeamMembers,
      teamMembersDetails: cleanedDetails,
      amount: calculatedAmount,
      transactionId: transactionIdStr,
      screenshot: req.file.path,
      paymentStatus: "PENDING"
    });

    await newRegistration.save();

    res.json({ message: "Registration submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Registration failed due to a server error. Please try again.",
      fieldErrors: {}
    });
  }
});

module.exports = router;