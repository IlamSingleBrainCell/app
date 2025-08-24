import React from 'react';
import PropertyCard from './PropertyCard';

const PropertyGrid = ({ properties, onPropertyClick }) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onPropertyClick={onPropertyClick}
          />
        ))}
      </div>
      
      {properties.length === 0 && (
        <div className="text-center py-16">
          <div className="text-gray-500 text-lg">
            No properties found
          </div>
          <p className="text-gray-400 mt-2">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default PropertyGrid;