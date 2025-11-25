import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface PropertyFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  neighborhood: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string;
}

const neighborhoods = ["All", "Westlands", "Kilimani", "Lavington", "Karen", "Parklands"];
const propertyTypes = ["All", "Apartment", "House", "Studio", "Villa"];

export default function PropertyFilters({ onFilterChange }: PropertyFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("All");
  const [propertyType, setPropertyType] = useState("All");
  const [priceRange, setPriceRange] = useState([20000, 200000]);
  const [bedrooms, setBedrooms] = useState("Any");

  const handleNeighborhoodClick = (neighborhood: string) => {
    setSelectedNeighborhood(neighborhood);
    onFilterChange({
      neighborhood,
      propertyType,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      bedrooms,
    });
    console.log('Filter changed:', { neighborhood });
  };

  const handlePropertyTypeChange = (value: string) => {
    setPropertyType(value);
    onFilterChange({
      neighborhood: selectedNeighborhood,
      propertyType: value,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      bedrooms,
    });
    console.log('Property type changed:', value);
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
  };

  const applyPriceFilter = () => {
    onFilterChange({
      neighborhood: selectedNeighborhood,
      propertyType,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      bedrooms,
    });
    console.log('Price filter applied:', priceRange);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {neighborhoods.map((neighborhood) => (
          <Badge
            key={neighborhood}
            variant={selectedNeighborhood === neighborhood ? "default" : "outline"}
            className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
            onClick={() => handleNeighborhoodClick(neighborhood)}
            data-testid={`badge-neighborhood-${neighborhood}`}
          >
            {neighborhood}
          </Badge>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <Button
          variant="outline"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="gap-2"
          data-testid="button-advanced-filters"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Advanced Filters
        </Button>
      </div>

      {showAdvanced && (
        <div className="grid md:grid-cols-3 gap-4 p-4 bg-card border border-card-border rounded-md">
          <div className="space-y-2">
            <label className="text-sm font-medium" data-testid="label-property-type">Property Type</label>
            <Select value={propertyType} onValueChange={handlePropertyTypeChange}>
              <SelectTrigger data-testid="select-property-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" data-testid="label-bedrooms">Bedrooms</label>
            <Select value={bedrooms} onValueChange={setBedrooms}>
              <SelectTrigger data-testid="select-bedrooms">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" data-testid="label-price-range">
              Price Range: KES {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()}
            </label>
            <Slider
              min={10000}
              max={300000}
              step={5000}
              value={priceRange}
              onValueChange={handlePriceChange}
              className="mt-2"
              data-testid="slider-price-range"
            />
            <Button size="sm" onClick={applyPriceFilter} className="w-full mt-2" data-testid="button-apply-price">
              Apply Price Filter
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
