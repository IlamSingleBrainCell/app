import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { Button } from './ui/button';

const PropertyCard = ({ property, onPropertyClick }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onPropertyClick(property.id)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
        <img 
          src={property.images[currentImageIndex]} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Image Navigation Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex 
                    ? 'bg-white' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Favorite Button */}
        <Button
          onClick={toggleFavorite}
          variant="ghost"
          size="sm"
          className="absolute top-3 right-3 p-2 hover:bg-transparent"
        >
          <Heart 
            className={`w-6 h-6 transition-colors ${
              isFavorite 
                ? 'fill-red-500 text-red-500' 
                : 'text-white hover:text-gray-200'
            }`}
          />
        </Button>
      </div>

      {/* Property Info */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 truncate">
            {property.location}
          </h3>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-current text-gray-900" />
            <span className="text-sm font-medium text-gray-900">
              {property.rating}
            </span>
          </div>
        </div>

        {/* Title */}
        <p className="text-gray-500 text-sm truncate">
          {property.title}
        </p>

        {/* Type */}
        <p className="text-gray-500 text-sm">
          {property.type} • {property.guests} guests
        </p>

        {/* Price */}
        <div className="flex items-center space-x-1">
          <span className="font-semibold text-gray-900">
            ${property.price}
          </span>
          <span className="text-gray-500 text-sm">
            night
          </span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;