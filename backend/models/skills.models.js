const mongoose = require("mongoose");

const skillsSchema = new mongoose.Schema(
  {
    skills: {
      type: ["string"],
      required: "true",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Skills", skillsSchema);
