import { Card } from "@/components/ui/card";

interface NeighborhoodCardProps {
  name: string;
  image: string;
  propertyCount: number;
  onClick?: () => void;
}

export default function NeighborhoodCard({
  name,
  image,
  propertyCount,
  onClick,
}: NeighborhoodCardProps) {
  return (
    <Card
      className="overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-transform"
      onClick={onClick}
      data-testid={`card-neighborhood-${name}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          data-testid={`img-neighborhood-${name}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-semibold text-xl mb-1" data-testid={`text-name-${name}`}>{name}</h3>
          <p className="text-sm text-white/90" data-testid={`text-count-${name}`}>
            {propertyCount} properties available
          </p>
        </div>
      </div>
    </Card>
  );
}
