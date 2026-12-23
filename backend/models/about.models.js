const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    experience: {
      type: Number,
      required: true,
    },
    projects: {
      type: Number,
      required: true,
    },
    technologiesLearned: {
      type: Number,
      required: true,
    },
    personalProjects: {
      type: Number,
      required: true,
    },
    contact: {
      email: {
        type: String,
        required: true,
      },
      name: {
        type: String,
        required: true,
      },
    },
    socialLinks: [
      {
        id: {
          type: Number,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        description: {
          type: String,
          required: true,
        },
        icon: {
          type: String,
          required: true,
        },
        link: {
          type: String,
          required: true,
        },
      },
    ],
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("About", aboutSchema);
