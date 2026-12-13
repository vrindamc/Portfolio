const SocialLink = require("../models/socialLink.model.js");

const getSocialLink = async (_req, res) => {
  try {
    const socialLink = await SocialLink.find();
    res.status(200).json(socialLink);
  } catch (error) {
    res.status(500).json({
      messages: error.messages,
    });
  }
};

const createSocialLink = async (req, res) => {
  try {
    const socialLink = await SocialLink.create(req.body);
    res.status(200).json({
      messages: "Data created Successfully",
      socialLink: socialLink,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getSocialLink,
  createSocialLink,
};
