import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchDishes, toggleDish as toggleDishRequest } from "../../../api/dishesApi";
import { useSocket } from "../../../hooks/useSocket";
import { FILTERS, filterDishes, getDishSummary } from "../utils/dishFilters";

export function useDishes() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState(FILTERS.all);
  const [pendingDishIds, setPendingDishIds] = useState([]);
  const [recentlyUpdatedDishId, setRecentlyUpdatedDishId] = useState(null);

  const markRecentlyUpdated = useCallback((dishId) => {
    setRecentlyUpdatedDishId(dishId);
    window.setTimeout(() => setRecentlyUpdatedDishId(null), 1700);
  }, []);

  const mergeDish = useCallback(
    (updatedDish) => {
      setDishes((current) =>
        current.map((dish) => (dish.dishId === updatedDish.dishId ? { ...dish, ...updatedDish } : dish))
      );
      markRecentlyUpdated(updatedDish.dishId);
    },
    [markRecentlyUpdated]
  );

  const socketConnected = useSocket(mergeDish);

  const loadDishes = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchDishes();
      setDishes(data);
    } catch (_err) {
      setError("We could not load the menu right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDishes();
  }, [loadDishes]);

  const toggleDish = async (dishId) => {
    const previousDishes = dishes;

    setPendingDishIds((current) => [...current, dishId]);
    setError("");
    setDishes((current) =>
      current.map((dish) => (dish.dishId === dishId ? { ...dish, isPublished: !dish.isPublished } : dish))
    );

    try {
      const updatedDish = await toggleDishRequest(dishId);
      mergeDish(updatedDish);
    } catch (_err) {
      setDishes(previousDishes);
      setError("That status change did not save. Your previous menu state was restored.");
    } finally {
      setPendingDishIds((current) => current.filter((id) => id !== dishId));
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setActiveFilter(FILTERS.all);
  };

  const filteredDishes = useMemo(
    () => filterDishes(dishes, searchTerm, activeFilter),
    [dishes, searchTerm, activeFilter]
  );

  const summary = useMemo(() => getDishSummary(dishes), [dishes]);

  return {
    dishes,
    filteredDishes,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    summary,
    pendingDishIds,
    recentlyUpdatedDishId,
    socketConnected,
    toggleDish,
    retry: loadDishes,
    resetFilters
  };
}

