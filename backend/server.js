const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const projectRoutes = require("./router/projectRoutes.js");
const aboutRoutes = require("./router/aboutRoutes.js");
const skillsRoutes = require("./router/skillRoutes.js");
const experienceRoutes = require("./router/experienceRoutes.js");
const educationRoutes = require("./router/educationRoutes.js");
const socialLinkRoutes = require("./router/socialLinkRoutes.js");

const app = express();
const PORT = 3001;

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/about", aboutRoutes);
app.use("/api/v1/skills", skillsRoutes);
app.use("/api/v1/experience", experienceRoutes);
app.use("/api/v1/education", educationRoutes);
app.use("/api/v1/socialLinks", socialLinkRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Backend Server is Running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
