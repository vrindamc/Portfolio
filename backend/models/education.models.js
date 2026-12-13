const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
  {
    qualification: {
      type: "string",
      required: "true",
    },
    startTime: {
      type: "string",
      required: "true",
    },
    endTime: {
      type: "string",
      required: "true",
    },

    institution: {
      type: "string",
      required: "true",
    },
    place: {
      type: "string",
      required: "true",
    },
    description: {
      type: "string",
      required: "true",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Education", educationSchema);
