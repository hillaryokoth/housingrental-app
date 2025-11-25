import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PropertyFilters from "@/components/PropertyFilters";
import PropertyCard from "@/components/PropertyCard";
import NeighborhoodCard from "@/components/NeighborhoodCard";
import PropertyDetailModal from "@/components/PropertyDetailModal";
import Footer from "@/components/Footer";
import type { Property } from "@shared/schema";
import type { FilterState } from "@/components/PropertyFilters";

import heroImage from '@assets/generated_images/nairobi_skyline_hero_image.png';
import westlandsImage from '@assets/generated_images/westlands_neighborhood_view.png';
import kilimanImage from '@assets/generated_images/kilimani_area_view.png';
import lavingtonImage from '@assets/generated_images/lavington_neighborhood_view.png';
import karenImage from '@assets/generated_images/karen_area_view.png';

const mockNeighborhoods = [
  { name: 'Westlands', image: westlandsImage, propertyCount: 145 },
  { name: 'Kilimani', image: kilimanImage, propertyCount: 128 },
  { name: 'Lavington', image: lavingtonImage, propertyCount: 89 },
  { name: 'Karen', image: karenImage, propertyCount: 67 },
];

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    neighborhood: 'All',
    propertyType: 'All',
    minPrice: 20000,
    maxPrice: 200000,
    bedrooms: 'Any',
  });

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: ['/api/properties', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.neighborhood !== 'All') params.append('neighborhood', filters.neighborhood);
      if (filters.propertyType !== 'All') params.append('propertyType', filters.propertyType);
      params.append('minPrice', filters.minPrice.toString());
      params.append('maxPrice', filters.maxPrice.toString());
      if (filters.bedrooms !== 'Any') params.append('bedrooms', filters.bedrooms);

      const response = await fetch(`/api/properties?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch properties');
      return response.json();
    },
  });

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleNeighborhoodClick = (neighborhood: string) => {
    setFilters({ ...filters, neighborhood });
    console.log('Neighborhood selected:', neighborhood);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection backgroundImage={heroImage} onSearch={handleSearch} />

        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-6" data-testid="text-neighborhoods-title">
            Popular Neighborhoods
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockNeighborhoods.map((neighborhood) => (
              <NeighborhoodCard
                key={neighborhood.name}
                {...neighborhood}
                onClick={() => handleNeighborhoodClick(neighborhood.name)}
              />
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-6" data-testid="text-properties-title">
            Featured Properties
          </h2>
          <PropertyFilters onFilterChange={setFilters} />
          <div className="mt-8">
            <p className="text-muted-foreground mb-4" data-testid="text-results-count">
              {isLoading ? 'Loading...' : `${properties.length} properties found`}
            </p>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-96 bg-card animate-pulse rounded-md" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onClick={() => setSelectedProperty(property)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4" data-testid="text-cta-title">
              Ready to Find Your Perfect Home?
            </h2>
            <p className="text-xl mb-6 text-primary-foreground/90" data-testid="text-cta-subtitle">
              Browse our extensive collection of rental properties across Nairobi
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <PropertyDetailModal
        property={selectedProperty}
        open={!!selectedProperty}
        onOpenChange={(open) => !open && setSelectedProperty(null)}
      />
    </div>
  );
}
