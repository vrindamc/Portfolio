const Experience = require("../models/experience.models.js");

const getExperience = async (req, res) => {
  try {
    const experience = await Experience.find();
    res.status(200).json(experience);
  } catch (error) {
    res.status(500).json({
      messages: experienceModels.error,
    });
  }
};

const createExperience = async (req, res) => {
  try {
    const experience = await Experience.create(req.body);
    res.status(200).json({
      messages: "Data Created Successfully",
      experience: experience,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getExperience,
  createExperience,
};
