const Skills = require("../models/skills.models.js");

const getSkills = async (_req, res) => {
  try {
    const skills = await Skills.find();
    res.status(200).json(skills);
  } catch (error) {
    res.status(500).json({
      messages: error.messages,
    });
  }
};

const createSkills = async (req, res) => {
  try {
    const skills = await Skills.create(req.body);
    res.status(200).json({
      messages: "Data Created Successfully",
      skills: skills,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getSkills,
  createSkills,
};
