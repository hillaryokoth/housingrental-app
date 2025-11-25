import PropertyDetailModal from '../PropertyDetailModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { Property } from '@shared/schema';
import modernLivingRoom from '@assets/generated_images/modern_living_room_interior.png';
import bedroom from '@assets/generated_images/contemporary_bedroom_interior.png';
import kitchen from '@assets/generated_images/modern_kitchen_interior.png';
import exterior from '@assets/generated_images/apartment_building_exterior.png';

export default function PropertyDetailModalExample() {
  const [open, setOpen] = useState(false);

  const property: Property = {
    id: '1',
    title: 'Luxurious 3 Bedroom Apartment in Westlands',
    description: 'Experience modern living in this stunning 3-bedroom apartment located in the heart of Westlands. Features include a spacious living area, modern kitchen with granite countertops, master ensuite, ample parking, and 24/7 security. The apartment offers beautiful views and is close to shopping malls, restaurants, and major transport routes.',
    price: 120000,
    bedrooms: 3,
    bathrooms: 2,
    propertyType: 'Apartment',
    neighborhood: 'Westlands',
    address: 'Parklands Road, Westlands',
    images: [modernLivingRoom, bedroom, kitchen, exterior],
    amenities: ['WiFi', 'Parking', 'Gym', '24/7 Security', 'Swimming Pool', 'Generator', 'Balcony', 'DSTV Ready'],
    landlordName: 'Jane Kamau',
    landlordPhone: '+254 712 345 678',
    landlordEmail: 'jane.kamau@example.com',
    verified: 1,
    featured: 1,
  };

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)} data-testid="button-open-modal">
        View Property Details
      </Button>
      <PropertyDetailModal property={property} open={open} onOpenChange={setOpen} />
    </div>
  );
}
