import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, CheckCircle2 } from "lucide-react";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <Card
      className="overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-transform"
      onClick={onClick}
      data-testid={`card-property-${property.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover"
          data-testid={`img-property-${property.id}`}
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm" data-testid={`badge-type-${property.id}`}>
            {property.propertyType}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-primary text-primary-foreground font-semibold" data-testid={`badge-price-${property.id}`}>
            KES {property.price.toLocaleString()}/mo
          </Badge>
        </div>
        {property.verified === 1 && (
          <div className="absolute bottom-3 right-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm gap-1" data-testid={`badge-verified-${property.id}`}>
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-lg line-clamp-1" data-testid={`text-title-${property.id}`}>
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1" data-testid={`text-location-${property.id}`}>{property.neighborhood}</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5" data-testid={`text-bedrooms-${property.id}`}>
            <Bed className="w-4 h-4 text-muted-foreground" />
            <span>{property.bedrooms} Bed{property.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-1.5" data-testid={`text-bathrooms-${property.id}`}>
            <Bath className="w-4 h-4 text-muted-foreground" />
            <span>{property.bathrooms} Bath{property.bathrooms !== 1 ? 's' : ''}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {property.amenities.slice(0, 3).map((amenity, idx) => (
            <Badge key={idx} variant="outline" className="text-xs" data-testid={`badge-amenity-${property.id}-${idx}`}>
              {amenity}
            </Badge>
          ))}
          {property.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{property.amenities.length - 3} more
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}
