# Design Guidelines: Nairobi Rental House Finder

## Design Approach
**Reference-Based Approach** drawing from Airbnb's visual card system, Zillow's property presentation, and Booking.com's trust-building patterns. This approach prioritizes visual discovery and emotional connection to properties while maintaining clear information hierarchy.

## Typography
**Font Stack:**
- Primary: Inter (Google Fonts) - headings, navigation, UI elements
- Secondary: System fonts for body text performance

**Hierarchy:**
- H1: 48px (desktop) / 32px (mobile), Bold - Hero headlines
- H2: 36px (desktop) / 28px (mobile), Semibold - Section titles
- H3: 24px (desktop) / 20px (mobile), Semibold - Property titles, card headers
- Body Large: 18px, Regular - Property descriptions, key info
- Body: 16px, Regular - Standard text, filters, details
- Small: 14px, Regular - Metadata, tags, secondary info
- Tiny: 12px, Medium - Labels, badges

## Layout System
**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24

**Container Strategy:**
- Full-width sections with inner max-w-7xl for main content
- Property cards: max-w-sm for grid items
- Detailed property view: max-w-4xl for optimal reading

**Grid System:**
- Desktop: 3-4 column property grids (grid-cols-3 lg:grid-cols-4)
- Tablet: 2 column (md:grid-cols-2)
- Mobile: Single column stacked

## Component Library

### Navigation
Top navigation bar with search prominence:
- Logo left, search bar center (expandable), user actions right
- Sticky navigation with subtle shadow on scroll
- Mobile: Hamburger menu with full-screen overlay

### Property Cards
Rich, image-forward cards:
- Large property image (aspect-ratio-4/3)
- Price badge overlay (top-right with blurred background)
- Property type badge (top-left)
- Card body: Property title, location with pin icon, bedroom/bathroom count, key amenities
- Hover state: Slight scale transform and shadow elevation

### Search & Filters
Prominent filter panel:
- Horizontal pill-style quick filters (Westlands, Kilimani, etc.)
- Expandable advanced filters panel (price slider, bedrooms dropdown, property type chips)
- Search input with location autocomplete

### Property Detail Page
Hero gallery:
- Large featured image with thumbnail carousel below
- Overlay buttons for share/save with blurred backgrounds
- Two-column layout: Left (images, description, amenities), Right (sticky booking/contact card)

### Map Integration
Interactive neighborhood map:
- Property markers clustered by area
- Click to preview property card popup
- Full-screen map toggle option

### Contact/Inquiry Forms
Trust-building contact sections:
- Agent/landlord profile card with photo and verification badges
- Inquiry form with preset messages ("Schedule viewing", "Request info")
- Response time indicator

### Trust Elements
Build credibility throughout:
- Verified property badges
- Agent ratings and review count
- Recent activity indicators ("12 people viewed today")
- Clear pricing with no hidden fees messaging

## Images

**Hero Section:**
Large hero image featuring modern Nairobi apartment/skyline (1920x800px recommended):
- Overlaid search bar with blurred background
- Headline: "Find Your Perfect Home in Nairobi"
- Subtle gradient overlay for text readability

**Property Listings:**
Each property requires 4-6 high-quality images:
- Exterior/building shot
- Living room
- Bedroom
- Kitchen
- Bathroom
- Neighborhood view (if available)

**Neighborhood Highlights:**
Section showing popular Nairobi areas with representative images:
- Westlands, Kilimani, Lavington, Karen, Parklands - each with atmospheric neighborhood photo

**Trust Section:**
Agent/landlord profile photos throughout for human connection and credibility

## Page Structure

**Homepage:**
1. Hero with search (100vh)
2. Popular neighborhoods (6 cards, 2 rows)
3. Featured properties grid (12 properties, 3 columns)
4. How it works (3-step process with icons)
5. Trust indicators (verification process, user testimonials)
6. Footer with areas, company info, social links

**Listing Page:**
1. Search bar + active filters
2. Results count and sort dropdown
3. Property grid (infinite scroll or pagination)
4. Side filter panel (desktop) / bottom sheet (mobile)

**Property Detail:**
1. Image gallery hero
2. Two-column layout (property details + contact card)
3. Amenities grid
4. Location map
5. Similar properties carousel
6. Footer

## Responsive Behavior
- Desktop: Multi-column grids, side-by-side layouts, persistent filters
- Tablet: 2-column grids, stacked detail sections
- Mobile: Single column, bottom sheet filters, thumb-friendly touch targets (min 44px)

## Accessibility
- High contrast ratios for all text
- Focus states for keyboard navigation
- Screen reader labels for icons and images
- Touch targets minimum 44x44px
- Form labels always visible