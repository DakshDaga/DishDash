const ApiError = require("../../utils/apiError");
const repository = require("./dishes.repository");

function toDishPayload(dish) {
  const source = typeof dish.toObject === "function" ? dish.toObject() : dish;

  return {
    id: source._id ? source._id.toString() : source.id,
    dishId: source.dishId,
    dishName: source.dishName,
    imageUrl: source.imageUrl,
    isPublished: source.isPublished,
    createdAt: source.createdAt,
    updatedAt: source.updatedAt
  };
}

async function getDishes() {
  const dishes = await repository.findAll();
  return dishes.map(toDishPayload);
}

async function getSummary() {
  return repository.countSummary();
}

async function toggleDish(dishId) {
  const dish = await repository.findByDishId(dishId);

  if (!dish) {
    throw new ApiError("Dish not found", 404);
  }

  dish.isPublished = !dish.isPublished;
  await dish.save();

  return toDishPayload(dish);
}

module.exports = {
  getDishes,
  getSummary,
  toggleDish,
  toDishPayload
};

