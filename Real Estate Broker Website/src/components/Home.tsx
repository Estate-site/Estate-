import { useState } from 'react';
import { Property } from '../App';
import { PropertyCard } from './PropertyCard';

interface HomeProps {
  properties: Property[];
}

export function Home({ properties }: HomeProps) {
  const [filterType, setFilterType] = useState<string>('All');

  const filteredProperties = filterType === 'All' 
    ? properties 
    : properties.filter(p => p.type === filterType);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-gray-900 mb-4">Find Your Dream Property</h1>
            <p className="text-gray-600 mb-8">
              Discover the perfect home, office, or investment property with our expert guidance
              and extensive portfolio of premium real estate.
            </p>
            <button className="bg-[#3A57E8] text-white px-6 md:px-8 py-3 rounded-lg hover:bg-[#2d45c7] transition-colors w-full sm:w-auto">
              Browse Properties
            </button>
          </div>
        </div>
      </section>

      {/* Filter and Properties Section */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-6 md:mb-8">
          <label htmlFor="filter" className="block text-gray-700 mb-2">
            Filter By
          </label>
          <select
            id="filter"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full md:min-w-[250px] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
          >
            <option value="All">All Properties</option>
            <option value="Flat">Flat</option>
            <option value="Bungalow">Bungalow</option>
            <option value="Farmhouse">Farmhouse</option>
            <option value="Commercial Space">Commercial Space</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No properties found for this filter.
          </div>
        )}
      </section>
    </div>
  );
}