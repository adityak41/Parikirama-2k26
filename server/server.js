// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();


// app.use(cors());
// app.use(express.json());

// app.use("/uploads", express.static("uploads"));
// app.use("/api/events", require("./routes/eventRoutes"));
// app.use("/api/register", require("./routes/registrationRoutes"));
// app.use("/api/admin", require("./routes/adminRoutes"));
// app.get("/", (req, res) => {
//   res.send("Inventro Backend Running ⚔️");
// });



// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



// const upload = require("./middleware/upload");

// app.post("/api/register", upload.single("screenshot"), async (req, res) => {

//   const imageUrl = req.file.path;

//   const newData = new Registration({
//     name: req.body.name,
//     screenshot: imageUrl,
//   });

//   await newData.save();

//   res.json({ message: "Registered Successfully" });
// });


const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/register", require("./routes/registrationRoutes"));
app.use("/api/vairagi", require("./routes/adminRoutes"));

app.get("/", (req, res) => {
  res.send("Inventro Backend Running ⚔️");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});