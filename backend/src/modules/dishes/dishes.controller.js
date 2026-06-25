const asyncHandler = require("../../utils/asyncHandler");
const sendResponse = require("../../utils/sendResponse");
const service = require("./dishes.service");

const getDishes = asyncHandler(async (_req, res) => {
  const dishes = await service.getDishes();
  sendResponse(res, 200, "Dishes fetched successfully", dishes);
});

const getSummary = asyncHandler(async (_req, res) => {
  const summary = await service.getSummary();
  sendResponse(res, 200, "Dish summary fetched successfully", summary);
});

const toggleDish = asyncHandler(async (req, res) => {
  const dish = await service.toggleDish(req.params.dishId);

  if (req.io) {
    req.io.emit("dishUpdated", dish);
  }

  sendResponse(res, 200, "Dish publish status updated successfully", dish);
});

module.exports = {
  getDishes,
  getSummary,
  toggleDish
};

