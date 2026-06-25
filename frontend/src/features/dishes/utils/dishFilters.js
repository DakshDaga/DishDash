export const FILTERS = {
  all: "all",
  published: "published",
  unpublished: "unpublished"
};

export function filterDishes(dishes, searchTerm, activeFilter) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return dishes.filter((dish) => {
    const matchesSearch = dish.dishName.toLowerCase().includes(normalizedSearch);
    const matchesFilter =
      activeFilter === FILTERS.all ||
      (activeFilter === FILTERS.published && dish.isPublished) ||
      (activeFilter === FILTERS.unpublished && !dish.isPublished);

    return matchesSearch && matchesFilter;
  });
}

export function getDishSummary(dishes) {
  const published = dishes.filter((dish) => dish.isPublished).length;

  return {
    total: dishes.length,
    published,
    unpublished: dishes.length - published
  };
}

