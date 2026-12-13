const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    startTime: {
      type: "string",
      required: "true",
    },
    endTime: {
      type: "string",
      required: "true",
    },
    designation: {
      type: "string",
      required: "true",
    },
    company: {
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

module.exports = mongoose.model("Experience", experienceSchema);
