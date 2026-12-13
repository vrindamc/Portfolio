const { getSocialLink } = require("../controllers/socialLink.controllers.js");
const {
  createSocialLink,
} = require("../controllers/socialLink.controllers.js");

const { Router } = require("express");

const router = Router();
router.route("/").get(getSocialLink);
router.route("/").post(createSocialLink);

module.exports = router;
