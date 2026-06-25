import http from "./http";

export async function fetchDishes() {
  const response = await http.get("/dishes");
  return response.data.data;
}

export async function toggleDish(dishId) {
  const response = await http.patch(`/dishes/${dishId}/toggle`);
  return response.data.data;
}

