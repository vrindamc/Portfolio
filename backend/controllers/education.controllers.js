const Education = require("../models/education.models.js");

const getEducation = async (_req, res) => {
  try {
    const education = await Education.find();
    res.status(200).json(education);
  } catch (error) {
    res.status(500).json({
      messages: error.messages,
    });
  }
};

const createEducation = async (req, res) => {
  try {
    const education = await Education.create(req.body);
    res.status(200).json({
      messages: "Data created Successfully",
      education: education,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getEducation,
  createEducation,
};
