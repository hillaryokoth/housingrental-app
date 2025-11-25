import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/nairobi_skyline_hero_image.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      backgroundImage={heroImage}
      onSearch={(query) => console.log('Search:', query)}
    />
  );
}
