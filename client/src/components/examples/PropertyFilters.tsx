import PropertyFilters from '../PropertyFilters';

export default function PropertyFiltersExample() {
  return (
    <div className="p-4">
      <PropertyFilters onFilterChange={(filters) => console.log('Filters:', filters)} />
    </div>
  );
}
