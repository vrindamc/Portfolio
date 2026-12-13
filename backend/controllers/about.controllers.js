const About = require("../models/about.models.js");

const getAbout = async (_req, res) => {
  try {
    const about = await About.find();
    res.status(200).json(about);
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

const createAbout = async (req, res) => {
  try {
    const about = await About.create(req.body);
    res.status(200).json({
      messages: "Data Created Successfully",
      about: about,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getAbout,
  createAbout,
};
