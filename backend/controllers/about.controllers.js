const About = require("../models/about.models.js");

const getAbout = async (_req, res) => {
  try {
    const about = await About.find();
    res.status(200).json(about[0]);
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
const updateAbout = async (req, res) => {
  try {
    const about = await About.findOneAndUpdate({}, req.body, {
      new: true,
      runValidators: true,
    });

    if (!about) {
      return res.status(404).json({
        message: "About data not found",
      });
    }

    res.status(200).json({
      message: "About data updated successfully",
      about,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAbout,
  createAbout,
  updateAbout,
};
