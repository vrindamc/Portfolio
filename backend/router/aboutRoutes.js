const { getAbout } = require("../controllers/about.controllers.js");
const { createAbout } = require("../controllers/about.controllers.js");
const { updateAbout } = require("../controllers/about.controllers.js");

const { Router } = require("express");

const router = Router();
router.route("/").get(getAbout);
router.route("/").post(createAbout);
router.route("/").put(updateAbout);

module.exports = router;
