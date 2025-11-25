# Nairobi Rentals - Rental Property Finder

## Overview
A modern web application for finding rental properties in Nairobi, Kenya. The platform helps users browse, search, and filter rental houses and apartments across popular neighborhoods like Westlands, Kilimani, Lavington, and Karen.

## Project Status
**Current State**: Fully functional MVP with property browsing, filtering, and detailed property views.

**Last Updated**: November 24, 2024

## Features

### Implemented ✅
- **Property Browsing**: View all available rental properties with rich property cards
- **Advanced Filtering**: Filter by neighborhood, property type, price range, and number of bedrooms
- **Property Details**: Detailed modal view with image gallery, amenities, and landlord contact info
- **Neighborhood Discovery**: Browse popular Nairobi neighborhoods with property counts
- **Responsive Design**: Mobile-first design that works on all devices
- **Dark Mode**: Full dark/light theme support with persistent preference
- **Real-time Updates**: Properties load dynamically via API with loading states

### Ready for Future Development
- User authentication and saved favorites
- Landlord dashboard for property management
- Booking/viewing schedule system
- Property comparison feature
- Interactive map integration
- Advanced search with more filters
- User reviews and ratings

## Technical Architecture

### Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Styling**: Tailwind CSS + Shadcn UI components
- **State Management**: TanStack Query (React Query)
- **Routing**: Wouter
- **Storage**: In-memory storage (MemStorage)

### Project Structure
```
client/
  src/
    components/     # Reusable UI components
    pages/          # Page components
    lib/            # Utilities and configuration
server/
  routes.ts         # API route handlers
  storage.ts        # Data storage layer
shared/
  schema.ts         # Shared TypeScript types and Zod schemas
```

### Key Components
- **PropertyCard**: Displays property preview with image, price, location, beds/baths
- **PropertyDetailModal**: Full property details with image gallery
- **PropertyFilters**: Neighborhood badges and advanced filter panel
- **NeighborhoodCard**: Showcases popular areas with property counts
- **HeroSection**: Landing section with search functionality
- **Header**: Navigation with theme toggle
- **Footer**: Site-wide footer with links

### API Endpoints
- `GET /api/properties` - List/filter properties
  - Query params: `neighborhood`, `propertyType`, `minPrice`, `maxPrice`, `bedrooms`
- `GET /api/properties/:id` - Get single property details
- `POST /api/contact` - Send inquiry to landlord (simulated)

### Data Model
Properties contain:
- Basic info: title, description, price, address
- Details: bedrooms, bathrooms, propertyType, neighborhood
- Media: images array (4+ images per property)
- Amenities: WiFi, Parking, Gym, Security, etc.
- Landlord: name, phone, email
- Status: verified, featured flags

## Design System

### Colors
- **Primary**: Green (#10b981 family) - for CTAs and highlights
- **Neutral**: Grays for backgrounds and text hierarchy
- **Semantic**: Success, warning, error states

### Typography
- **Font**: Inter (clean, modern sans-serif)
- **Hierarchy**: 
  - H1: 48px/32px (desktop/mobile) for hero
  - H2: 36px/28px for section titles
  - H3: 24px/20px for property titles
  - Body: 16px standard, 14px small, 12px tiny

### Layout
- **Max Width**: 1280px (max-w-7xl) for main content
- **Grid**: Responsive 1/2/3 column layout for property cards
- **Spacing**: Consistent use of Tailwind spacing scale (4, 6, 8, 12, 16, 24)

## Running the Project

### Development
The project runs via a single command:
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on port 5000.

### Environment
- Node.js 20
- No database required (uses in-memory storage)
- No environment variables needed for basic functionality

## Seed Data
The application comes pre-populated with 8 sample properties across different neighborhoods:
- Westlands: 2 properties
- Kilimani: 2 properties  
- Lavington: 2 properties
- Karen: 1 property
- Parklands: 1 property

Properties range from KES 45,000 (studio) to KES 250,000 (luxury villa) per month.

## User Preferences
- Clean, modern design inspired by Airbnb and Zillow
- Focus on visual discovery with high-quality property images
- Trust-building elements (verified badges, landlord profiles)
- Mobile-optimized for on-the-go property hunting

## Development Notes

### Mock Data
All property data is currently generated in `server/storage.ts`. Mock functionality is marked with `//todo: remove mock functionality` comments for easy identification when transitioning to real data.

### Image Assets
Property images are AI-generated and stored in `attached_assets/generated_images/`. They're imported using the `@assets` alias in the frontend.

### Testing
End-to-end tests verify:
- Property browsing and filtering
- Neighborhood selection
- Advanced filters (price, bedrooms, type)
- Property detail modal with image gallery
- Theme toggle functionality
- Responsive behavior

## Future Enhancements Priority
1. Add user accounts and authentication
2. Implement landlord dashboard for posting properties
3. Add interactive map with property markers
4. Enable property comparison feature
5. Build inquiry/messaging system
6. Add property reviews and ratings
7. Implement advanced search with more filters
8. Create neighborhood guides with area information
