import DishCard from "./DishCard";

export default function DishesGrid({ dishes, pendingDishIds, recentlyUpdatedDishId, onToggle }) {
  return (
    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {dishes.map((dish) => (
        <DishCard
          key={dish.dishId}
          dish={dish}
          pending={pendingDishIds.includes(dish.dishId)}
          recentlyUpdated={recentlyUpdatedDishId === dish.dishId}
          onToggle={onToggle}
        />
      ))}
    </section>
  );
}

