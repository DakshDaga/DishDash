const express = require("express");
const controller = require("./dishes.controller");

const router = express.Router();

router.get("/", controller.getDishes);
router.get("/summary", controller.getSummary);
router.patch("/:dishId/toggle", controller.toggleDish);

module.exports = router;

