import PropertyCard from '../PropertyCard';
import type { Property } from '@shared/schema';
import modernLivingRoom from '@assets/generated_images/modern_living_room_interior.png';

export default function PropertyCardExample() {
  const property: Property = {
    id: '1',
    title: 'Modern 2 Bedroom Apartment in Westlands',
    description: 'Beautiful apartment with great amenities',
    price: 85000,
    bedrooms: 2,
    bathrooms: 2,
    propertyType: 'Apartment',
    neighborhood: 'Westlands',
    address: '123 Parklands Road',
    images: [modernLivingRoom],
    amenities: ['WiFi', 'Parking', 'Gym', 'Security'],
    landlordName: 'John Doe',
    landlordPhone: '+254712345678',
    landlordEmail: 'john@example.com',
    verified: 1,
    featured: 1,
  };

  return (
    <div className="max-w-sm">
      <PropertyCard property={property} onClick={() => console.log('Property clicked')} />
    </div>
  );
}
