const mongoose = require("mongoose");
const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");
const createApp = require("../src/app");
const Dish = require("../src/modules/dishes/dishes.model");
const seedDishes = require("../src/data/dishes.json");

let mongoServer;
let io;
let app;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

beforeEach(async () => {
  io = { emit: jest.fn() };
  app = createApp(io);
  await Dish.deleteMany({});
  await Dish.insertMany(seedDishes);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("dishes API", () => {
  it("returns all dishes sorted by dishId", async () => {
    const response = await request(app).get("/api/dishes");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(5);
    expect(response.body.data.map((dish) => dish.dishId)).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("toggles a dish and emits a real-time event", async () => {
    const response = await request(app).patch("/api/dishes/1/toggle");

    expect(response.status).toBe(200);
    expect(response.body.data.dishId).toBe("1");
    expect(response.body.data.isPublished).toBe(false);
    expect(io.emit).toHaveBeenCalledWith("dishUpdated", expect.objectContaining({ dishId: "1", isPublished: false }));
  });

  it("returns a clean 404 when the dish is missing", async () => {
    const response = await request(app).patch("/api/dishes/999/toggle");

    expect(response.status).toBe(404);
    expect(response.body).toEqual(expect.objectContaining({ success: false, message: "Dish not found" }));
    expect(io.emit).not.toHaveBeenCalled();
  });

  it("returns dish summary counts", async () => {
    await request(app).patch("/api/dishes/1/toggle");

    const response = await request(app).get("/api/dishes/summary");

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({ total: 5, published: 4, unpublished: 1 });
  });
});

