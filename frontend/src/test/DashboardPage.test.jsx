import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DashboardPage from "../pages/DashboardPage";
import { fetchDishes } from "../api/dishesApi";

vi.mock("../api/dishesApi", () => ({
  fetchDishes: vi.fn(),
  toggleDish: vi.fn()
}));

vi.mock("../lib/socket", () => ({
  createDishSocket: () => ({
    on: vi.fn(),
    off: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn()
  })
}));

const dishes = [
  {
    dishId: "1",
    dishName: "Jeera Rice",
    imageUrl: "https://example.com/jeera.jpg",
    isPublished: true,
    updatedAt: new Date().toISOString()
  },
  {
    dishId: "2",
    dishName: "Paneer Tikka",
    imageUrl: "https://example.com/paneer.jpg",
    isPublished: false,
    updatedAt: new Date().toISOString()
  }
];

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows skeleton cards while dishes are loading", () => {
    fetchDishes.mockReturnValue(new Promise(() => {}));

    render(<DashboardPage />);

    expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
  });

  it("renders fetched dishes", async () => {
    fetchDishes.mockResolvedValue(dishes);

    render(<DashboardPage />);

    expect(await screen.findByText("Jeera Rice")).toBeInTheDocument();
    expect(screen.getByText("Paneer Tikka")).toBeInTheDocument();
    expect(screen.getByText("Total dishes")).toBeInTheDocument();
  });

  it("filters dishes by search text", async () => {
    const user = userEvent.setup();
    fetchDishes.mockResolvedValue(dishes);

    render(<DashboardPage />);

    await screen.findByText("Jeera Rice");
    await user.type(screen.getByPlaceholderText("Search dishes..."), "paneer");

    await waitFor(() => {
      expect(screen.queryByText("Jeera Rice")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Paneer Tikka")).toBeInTheDocument();
  });

  it("shows empty state when no dish matches the view", async () => {
    const user = userEvent.setup();
    fetchDishes.mockResolvedValue(dishes);

    render(<DashboardPage />);

    await screen.findByText("Jeera Rice");
    await user.type(screen.getByPlaceholderText("Search dishes..."), "sushi");

    expect(await screen.findByText("No dishes match this view")).toBeInTheDocument();
  });
});

