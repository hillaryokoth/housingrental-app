import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all properties or filter them
  app.get("/api/properties", async (req, res) => {
    try {
      const { neighborhood, propertyType, minPrice, maxPrice, bedrooms } = req.query;

      const filters: {
        neighborhood?: string;
        propertyType?: string;
        minPrice?: number;
        maxPrice?: number;
        minBedrooms?: number;
      } = {};

      if (neighborhood && typeof neighborhood === 'string') {
        filters.neighborhood = neighborhood;
      }

      if (propertyType && typeof propertyType === 'string') {
        filters.propertyType = propertyType;
      }

      if (minPrice && typeof minPrice === 'string') {
        filters.minPrice = parseInt(minPrice);
      }

      if (maxPrice && typeof maxPrice === 'string') {
        filters.maxPrice = parseInt(maxPrice);
      }

      if (bedrooms && typeof bedrooms === 'string' && bedrooms !== 'Any') {
        filters.minBedrooms = parseInt(bedrooms);
      }

      const properties = await storage.filterProperties(filters);
      res.json(properties);
    } catch (error) {
      console.error('Error fetching properties:', error);
      res.status(500).json({ error: 'Failed to fetch properties' });
    }
  });

  // Get a single property by ID
  app.get("/api/properties/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const property = await storage.getPropertyById(id);

      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }

      res.json(property);
    } catch (error) {
      console.error('Error fetching property:', error);
      res.status(500).json({ error: 'Failed to fetch property' });
    }
  });

  // Contact landlord endpoint (simulated)
  app.post("/api/contact", async (req, res) => {
    try {
      const { propertyId, name, email, phone, message } = req.body;

      // In a real app, this would send an email or SMS to the landlord
      console.log('Contact inquiry received:', {
        propertyId,
        name,
        email,
        phone,
        message,
      });

      // Simulate successful contact
      res.json({
        success: true,
        message: 'Your inquiry has been sent to the landlord. They will contact you soon.',
      });
    } catch (error) {
      console.error('Error processing contact:', error);
      res.status(500).json({ error: 'Failed to send inquiry' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
