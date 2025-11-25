import { type Property, type InsertProperty } from "@shared/schema";
import { randomUUID } from "crypto";

// Import property images
const mockPropertyImages = {
  modernLivingRoom: '/assets/generated_images/modern_living_room_interior.png',
  bedroom: '/assets/generated_images/contemporary_bedroom_interior.png',
  kitchen: '/assets/generated_images/modern_kitchen_interior.png',
  exterior: '/assets/generated_images/apartment_building_exterior.png',
  studio: '/assets/generated_images/studio_apartment_interior.png',
};

export interface IStorage {
  // Properties
  getAllProperties(): Promise<Property[]>;
  getPropertyById(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  filterProperties(filters: {
    neighborhood?: string;
    propertyType?: string;
    minPrice?: number;
    maxPrice?: number;
    minBedrooms?: number;
  }): Promise<Property[]>;
}

export class MemStorage implements IStorage {
  private properties: Map<string, Property>;

  constructor() {
    this.properties = new Map();
    this.seedProperties();
  }

  private seedProperties() {
    const seedData: InsertProperty[] = [
      {
        title: 'Modern 2 Bedroom Apartment in Westlands',
        description: 'Beautiful modern apartment with great amenities and stunning views. This spacious property features contemporary finishes, large windows with natural light, and access to world-class facilities.',
        price: 85000,
        bedrooms: 2,
        bathrooms: 2,
        propertyType: 'Apartment',
        neighborhood: 'Westlands',
        address: 'Parklands Road, Westlands',
        images: [mockPropertyImages.modernLivingRoom, mockPropertyImages.bedroom, mockPropertyImages.kitchen, mockPropertyImages.exterior],
        amenities: ['WiFi', 'Parking', 'Gym', '24/7 Security', 'Swimming Pool'],
        landlordName: 'John Doe',
        landlordPhone: '+254 712 345 678',
        landlordEmail: 'john@example.com',
        verified: 1,
        featured: 1,
      },
      {
        title: 'Spacious 3 Bedroom House in Lavington',
        description: 'Elegant house with garden and ample parking space. Perfect for families looking for a quiet, upscale neighborhood with excellent security and proximity to international schools.',
        price: 150000,
        bedrooms: 3,
        bathrooms: 3,
        propertyType: 'House',
        neighborhood: 'Lavington',
        address: 'Lavington Drive',
        images: [mockPropertyImages.exterior, mockPropertyImages.modernLivingRoom, mockPropertyImages.bedroom, mockPropertyImages.kitchen],
        amenities: ['Garden', 'Parking', '24/7 Security', 'DSTV', 'Generator'],
        landlordName: 'Mary Njeri',
        landlordPhone: '+254 722 456 789',
        landlordEmail: 'mary@example.com',
        verified: 1,
        featured: 0,
      },
      {
        title: 'Cozy Studio Apartment in Kilimani',
        description: 'Perfect for young professionals, modern and affordable. This well-designed studio maximizes space efficiency while maintaining comfort and style. Walking distance to restaurants and shopping.',
        price: 45000,
        bedrooms: 1,
        bathrooms: 1,
        propertyType: 'Studio',
        neighborhood: 'Kilimani',
        address: 'Kindaruma Road, Kilimani',
        images: [mockPropertyImages.studio, mockPropertyImages.kitchen, mockPropertyImages.bedroom, mockPropertyImages.exterior],
        amenities: ['WiFi', 'Parking', 'Security', 'Water Backup'],
        landlordName: 'Peter Ochieng',
        landlordPhone: '+254 733 567 890',
        landlordEmail: 'peter@example.com',
        verified: 0,
        featured: 0,
      },
      {
        title: 'Luxury 4 Bedroom Villa in Karen',
        description: 'Stunning villa with beautiful landscaping and premium finishes. This exclusive property offers the ultimate in luxury living with sprawling gardens, modern amenities, and breathtaking views.',
        price: 250000,
        bedrooms: 4,
        bathrooms: 4,
        propertyType: 'Villa',
        neighborhood: 'Karen',
        address: 'Karen Road',
        images: [mockPropertyImages.exterior, mockPropertyImages.modernLivingRoom, mockPropertyImages.bedroom, mockPropertyImages.kitchen],
        amenities: ['Garden', 'Swimming Pool', 'Gym', 'Staff Quarters', '24/7 Security', 'Generator', 'Parking'],
        landlordName: 'Sarah Wanjiru',
        landlordPhone: '+254 744 678 901',
        landlordEmail: 'sarah@example.com',
        verified: 1,
        featured: 1,
      },
      {
        title: 'Affordable 2 Bedroom in Parklands',
        description: 'Great value apartment in a safe neighborhood. Ideal for young families or professionals seeking quality accommodation without breaking the bank.',
        price: 60000,
        bedrooms: 2,
        bathrooms: 2,
        propertyType: 'Apartment',
        neighborhood: 'Parklands',
        address: 'Parklands Avenue',
        images: [mockPropertyImages.modernLivingRoom, mockPropertyImages.bedroom, mockPropertyImages.kitchen, mockPropertyImages.exterior],
        amenities: ['Parking', 'Security', 'Water Backup', 'Balcony'],
        landlordName: 'James Mwangi',
        landlordPhone: '+254 755 789 012',
        landlordEmail: 'james@example.com',
        verified: 1,
        featured: 0,
      },
      {
        title: 'Elegant 3 Bedroom Apartment in Kilimani',
        description: 'Spacious and well-maintained with modern amenities. Features include an open-plan kitchen, large balcony, and access to premium facilities in a secure compound.',
        price: 95000,
        bedrooms: 3,
        bathrooms: 2,
        propertyType: 'Apartment',
        neighborhood: 'Kilimani',
        address: 'Mandera Road, Kilimani',
        images: [mockPropertyImages.bedroom, mockPropertyImages.modernLivingRoom, mockPropertyImages.kitchen, mockPropertyImages.exterior],
        amenities: ['WiFi', 'Parking', 'Gym', 'Security', 'DSTV Ready'],
        landlordName: 'Grace Mutua',
        landlordPhone: '+254 766 890 123',
        landlordEmail: 'grace@example.com',
        verified: 1,
        featured: 0,
      },
      {
        title: 'Modern 1 Bedroom Apartment in Westlands',
        description: 'Compact yet comfortable one-bedroom unit perfect for singles or couples. Located in the heart of Westlands with easy access to offices, malls, and entertainment.',
        price: 55000,
        bedrooms: 1,
        bathrooms: 1,
        propertyType: 'Apartment',
        neighborhood: 'Westlands',
        address: 'Westlands Square',
        images: [mockPropertyImages.studio, mockPropertyImages.bedroom, mockPropertyImages.kitchen, mockPropertyImages.exterior],
        amenities: ['WiFi', 'Parking', 'Security', 'Balcony'],
        landlordName: 'David Kimani',
        landlordPhone: '+254 777 901 234',
        landlordEmail: 'david@example.com',
        verified: 1,
        featured: 0,
      },
      {
        title: 'Premium 3 Bedroom Penthouse in Lavington',
        description: 'Top-floor penthouse with panoramic city views. This exceptional property offers luxury finishes, a private terrace, and exclusive access to premium amenities.',
        price: 180000,
        bedrooms: 3,
        bathrooms: 3,
        propertyType: 'Apartment',
        neighborhood: 'Lavington',
        address: 'James Gichuru Road',
        images: [mockPropertyImages.modernLivingRoom, mockPropertyImages.bedroom, mockPropertyImages.kitchen, mockPropertyImages.exterior],
        amenities: ['WiFi', 'Parking', 'Gym', 'Swimming Pool', '24/7 Security', 'Elevator', 'Generator', 'Terrace'],
        landlordName: 'Elizabeth Otieno',
        landlordPhone: '+254 788 012 345',
        landlordEmail: 'elizabeth@example.com',
        verified: 1,
        featured: 1,
      },
    ];

    seedData.forEach((property) => {
      const id = randomUUID();
      const fullProperty: Property = {
        ...property,
        id,
        verified: property.verified ?? 0,
        featured: property.featured ?? 0,
      };
      this.properties.set(id, fullProperty);
    });
  }

  async getAllProperties(): Promise<Property[]> {
    return Array.from(this.properties.values());
  }

  async getPropertyById(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = {
      ...insertProperty,
      id,
      verified: insertProperty.verified ?? 0,
      featured: insertProperty.featured ?? 0,
    };
    this.properties.set(id, property);
    return property;
  }

  async filterProperties(filters: {
    neighborhood?: string;
    propertyType?: string;
    minPrice?: number;
    maxPrice?: number;
    minBedrooms?: number;
  }): Promise<Property[]> {
    let properties = Array.from(this.properties.values());

    if (filters.neighborhood && filters.neighborhood !== 'All') {
      properties = properties.filter(p => p.neighborhood === filters.neighborhood);
    }

    if (filters.propertyType && filters.propertyType !== 'All') {
      properties = properties.filter(p => p.propertyType === filters.propertyType);
    }

    if (filters.minPrice !== undefined) {
      properties = properties.filter(p => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      properties = properties.filter(p => p.price <= filters.maxPrice!);
    }

    if (filters.minBedrooms !== undefined && filters.minBedrooms > 0) {
      properties = properties.filter(p => p.bedrooms >= filters.minBedrooms!);
    }

    return properties;
  }
}

export const storage = new MemStorage();
