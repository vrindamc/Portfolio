const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    number: {
      type: "string",
      required: "true",
    },
    title: {
      type: "string",
      required: "true",
    },
    description: {
      type: "string",
      required: "true",
    },
    technologies: {
      type: ["string"],
      required: "true",
    },
    metric: {
      type: "string",
      required: "true",
    },
    metricLabel: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
module.exports = mongoose.model("Project", projectSchema);
