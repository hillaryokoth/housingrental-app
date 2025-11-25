import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Bed, Bath, CheckCircle2, Phone, Mail } from "lucide-react";
import type { Property } from "@shared/schema";
import { useState } from "react";

interface PropertyDetailModalProps {
  property: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PropertyDetailModal({
  property,
  open,
  onOpenChange,
}: PropertyDetailModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl" data-testid="text-property-title">
            {property.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="aspect-video overflow-hidden rounded-md">
              <img
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-full object-cover"
                data-testid="img-property-main"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {property.images.map((image, idx) => (
                <div
                  key={idx}
                  className={`aspect-video overflow-hidden rounded-md cursor-pointer border-2 ${
                    selectedImage === idx ? 'border-primary' : 'border-transparent'
                  }`}
                  onClick={() => {
                    setSelectedImage(idx);
                    console.log('Image selected:', idx);
                  }}
                  data-testid={`img-thumbnail-${idx}`}
                >
                  <img
                    src={image}
                    alt={`${property.title} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-property-price">
                KES {property.price.toLocaleString()}/month
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span data-testid="text-property-location">{property.neighborhood}, {property.address}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2" data-testid="text-property-bedrooms">
                <Bed className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{property.bedrooms} Bedrooms</span>
              </div>
              <div className="flex items-center gap-2" data-testid="text-property-bathrooms">
                <Bath className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{property.bathrooms} Bathrooms</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary" data-testid="badge-property-type">{property.propertyType}</Badge>
            {property.verified === 1 && (
              <Badge variant="secondary" className="gap-1" data-testid="badge-property-verified">
                <CheckCircle2 className="w-3 h-3" />
                Verified Property
              </Badge>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-2">Description</h3>
            <p className="text-muted-foreground" data-testid="text-property-description">
              {property.description}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2" data-testid={`text-amenity-${idx}`}>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="bg-card p-4 rounded-md border border-card-border">
            <h3 className="font-semibold text-lg mb-3">Contact Landlord</h3>
            <div className="space-y-3">
              <div>
                <p className="font-medium" data-testid="text-landlord-name">{property.landlordName}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Button className="gap-2 w-full" data-testid="button-call-landlord">
                  <Phone className="w-4 h-4" />
                  {property.landlordPhone}
                </Button>
                <Button variant="outline" className="gap-2 w-full" data-testid="button-email-landlord">
                  <Mail className="w-4 h-4" />
                  {property.landlordEmail}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
