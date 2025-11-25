import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface HeroSectionProps {
  onSearch: (query: string) => void;
  backgroundImage: string;
}

export default function HeroSection({ onSearch, backgroundImage }: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    onSearch(searchQuery);
    console.log('Search triggered:', searchQuery);
  };

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <img
        src={backgroundImage}
        alt="Nairobi skyline"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4" data-testid="text-hero-title">
          Find Your Perfect Home in Nairobi
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90" data-testid="text-hero-subtitle">
          Browse thousands of rental properties across Nairobi's best neighborhoods
        </p>
        <div className="flex gap-2 max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-2 rounded-md">
          <Input
            type="search"
            placeholder="Search by neighborhood, property type..."
            className="bg-white text-foreground border-0 focus-visible:ring-0 flex-1"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            data-testid="input-search"
          />
          <Button onClick={handleSearch} className="gap-2" data-testid="button-search">
            <Search className="w-4 h-4" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
