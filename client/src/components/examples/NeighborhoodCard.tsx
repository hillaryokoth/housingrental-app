import NeighborhoodCard from '../NeighborhoodCard';
import westlandsImage from '@assets/generated_images/westlands_neighborhood_view.png';

export default function NeighborhoodCardExample() {
  return (
    <div className="max-w-sm">
      <NeighborhoodCard
        name="Westlands"
        image={westlandsImage}
        propertyCount={145}
        onClick={() => console.log('Westlands clicked')}
      />
    </div>
  );
}
