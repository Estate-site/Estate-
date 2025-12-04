import { useState } from 'react';
import { Property } from '../App';
import { PropertyCard } from './PropertyCard';

interface PropertiesProps {
  properties: Property[];
}

export function Properties({ properties }: PropertiesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Flat', 'Bungalow', 'Farmhouse', 'Commercial Space'];

  const filteredProperties = selectedCategory === 'All'
    ? properties
    : properties.filter(p => p.type === selectedCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
      <h1 className="text-gray-900 mb-6 md:mb-8">Our Properties</h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-2 md:gap-4 mb-8 md:mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 md:px-6 py-2 rounded-lg transition-colors text-sm md:text-base ${
              selectedCategory === category
                ? 'bg-[#3A57E8] text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#3A57E8] hover:text-[#3A57E8]'
            }`}
          >
            {category === 'All' ? 'All Properties' : category}
          </button>
        ))}
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No properties found in this category.
        </div>
      )}
    </div>
  );
}