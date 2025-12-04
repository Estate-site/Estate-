import { Link } from 'react-router-dom';
import { Property } from '../App';
import { ImageSlider } from './ImageSlider';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link to={`/properties/${property.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow relative">
        {property.sold && (
          <div className="absolute top-4 right-4 z-10 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg">
            SOLD
          </div>
        )}
        <ImageSlider images={property.images} alt={property.name} height="h-[250px]" />
        <div className="p-6">
          <h3 className="text-gray-900 mb-2">{property.name}</h3>
          <p className="text-[#3A57E8] mb-3">{property.price}</p>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{property.description}</p>
          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm">
            {property.type}
          </span>
        </div>
      </div>
    </Link>
  );
}