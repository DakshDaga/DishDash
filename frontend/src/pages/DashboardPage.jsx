import EmptyState from "../components/shared/EmptyState";
import ErrorState from "../components/shared/ErrorState";
import LoadingSkeleton from "../components/shared/LoadingSkeleton";
import DashboardHeader from "../features/dishes/components/DashboardHeader";
import DashboardStats from "../features/dishes/components/DashboardStats";
import DashboardToolbar from "../features/dishes/components/DashboardToolbar";
import DishesGrid from "../features/dishes/components/DishesGrid";
import { useDishes } from "../features/dishes/hooks/useDishes";

export default function DashboardPage() {
  const {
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
    retry,
    resetFilters
  } = useDishes();

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <DashboardHeader socketConnected={socketConnected} />
        <DashboardStats summary={summary} socketConnected={socketConnected} />
        <DashboardToolbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {error && <ErrorState message={error} onRetry={retry} />}
        {loading ? (
          <LoadingSkeleton />
        ) : filteredDishes.length ? (
          <DishesGrid
            dishes={filteredDishes}
            pendingDishIds={pendingDishIds}
            recentlyUpdatedDishId={recentlyUpdatedDishId}
            onToggle={toggleDish}
          />
        ) : (
          <EmptyState onReset={resetFilters} />
        )}
      </div>
    </main>
  );
}

