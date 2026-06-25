const Dish = require("./dishes.model");

function sortByDishId(query) {
  return query.sort({ dishId: 1 });
}

async function findAll() {
  const dishes = await sortByDishId(Dish.find().lean());
  return dishes.sort((a, b) => Number(a.dishId) - Number(b.dishId));
}

async function findByDishId(dishId) {
  return Dish.findOne({ dishId });
}

async function upsertMany(dishes) {
  const operations = dishes.map((dish) => ({
    updateOne: {
      filter: { dishId: dish.dishId },
      update: { $set: dish },
      upsert: true
    }
  }));

  return Dish.bulkWrite(operations);
}

async function countSummary() {
  const [total, published] = await Promise.all([
    Dish.countDocuments(),
    Dish.countDocuments({ isPublished: true })
  ]);

  return {
    total,
    published,
    unpublished: total - published
  };
}

module.exports = {
  findAll,
  findByDishId,
  upsertMany,
  countSummary
};

