const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const projectRoutes = require("./router/projectRoutes.js");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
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

// Home route
app.get("/", (req, res) => {
  res.send("Backend Server is Running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
