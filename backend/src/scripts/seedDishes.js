const dishes = require("../data/dishes.json");
const { connectDb, disconnectDb } = require("../db/connect");
const repository = require("../modules/dishes/dishes.repository");

async function seedDishes() {
  await connectDb();
  const result = await repository.upsertMany(dishes);

  console.log("Dish seed completed");
  console.log(`Matched: ${result.matchedCount}`);
  console.log(`Inserted: ${result.upsertedCount}`);
  console.log(`Modified: ${result.modifiedCount}`);

  await disconnectDb();
}

seedDishes().catch(async (error) => {
  console.error("Dish seed failed", error);
  await disconnectDb();
  process.exit(1);
});

