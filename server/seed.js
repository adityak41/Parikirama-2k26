require("dotenv").config();
const mongoose = require("mongoose");
const Event = require("./models/Event");

mongoose.connect(process.env.MONGO_URI);

const events = [
  {
    title: "Rune of Algorithms",
    slug: "rune-of-algorithms",
    fee: 199,
    maxTeamSize: 4
  },
  {
    title: "Odin's Vision",
    slug: "odins-vision",
    fee: 299,
    maxTeamSize: 3
  },
  {
    title: "The MERN Longship",
    slug: "mern-longship",
    fee: 249,
    maxTeamSize: 4
  },
  {
    title: "Shield Wall Defense",
    slug: "shield-wall-defense",
    fee: 149,
    maxTeamSize: 2
  },
  {
    title: "CADmenia",
    slug: "Civil Department",
    fee: 120,
    maxTeamSize: 1
  }
];

const seedData = async () => {
  await Event.deleteMany();
  await Event.insertMany(events);
  console.log("Events Seeded 🔥");
  process.exit();
};

seedData();