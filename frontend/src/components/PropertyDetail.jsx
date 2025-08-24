import React, { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  Star, 
  Share, 
  Heart, 
  ChevronLeft,
  CalendarIcon,
  Users,
  Wifi,
  Car,
  Tv,
  AirVent,
  Waves,
  Mountain
} from 'lucide-react';
import { format } from 'date-fns';

const amenityIcons = {
  'WiFi': Wifi,
  'Kitchen': Tv,
  'AC': AirVent,
  'Washer': Waves,
  'TV': Tv,
  'Parking': Car,
  'Pool': Waves,
  'Ocean view': Mountain,
  'Fireplace': Mountain,
  'Heating': AirVent,
  'Mountain view': Mountain,
  'Beach access': Waves,
  'Garden': Mountain,
  'City view': Mountain
};

const PropertyDetail = ({ propertyId, properties, onBack, onBooking }) => {
  const property = properties.find(p => p.id === propertyId);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">Property not found</h2>
          <Button onClick={onBack} className="mt-4">
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const calculateTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const days = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    return days * property.price;
  };

  const handleBooking = () => {
    const bookingData = {
      property: property,
      checkIn,
      checkOut,
      guests,
      total: calculateTotal(),
      nights: Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
    };
    onBooking(bookingData);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const canBook = checkIn && checkOut && checkIn < checkOut;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="flex items-center space-x-1">
              <Share className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex items-center space-x-1"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="hidden sm:inline">Save</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-6">
        {/* Title and Rating */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            {property.title}
          </h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-medium">{property.rating}</span>
              <span className="text-gray-500">({property.reviews} reviews)</span>
            </div>
            <span className="text-gray-500">•</span>
            <span className="text-gray-900 font-medium underline">
              {property.location}
            </span>
          </div>
        </div>

        {/* Images */}
        <div className="mb-8">
          <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
            <img 
              src={property.images[currentImageIndex]} 
              alt={property.title}
              className="w-full h-full object-cover"
            />
            
            {property.images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {property.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Host Info */}
            <div className="flex items-center space-x-4 pb-6 border-b border-gray-200">
              <img 
                src={property.host.avatar} 
                alt={property.host.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-lg">
                  {property.type} hosted by {property.host.name}
                </h3>
                <p className="text-gray-500">
                  {property.guests} guests • {property.bedrooms} bedrooms • {property.bathrooms} bathrooms
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="pb-6 border-b border-gray-200">
              <p className="text-gray-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="pb-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || Wifi;
                  return (
                    <div key={amenity} className="flex items-center space-x-3">
                      <IconComponent className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-900">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews Preview */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <h3 className="text-xl font-semibold">
                  {property.rating} • {property.reviews} reviews
                </h3>
              </div>
              <div className="text-center py-8 text-gray-500">
                Reviews would be displayed here
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="border border-gray-300 rounded-xl p-6 shadow-lg">
                <div className="flex items-baseline space-x-1 mb-4">
                  <span className="text-2xl font-semibold">${property.price}</span>
                  <span className="text-gray-500">night</span>
                </div>

                <div className="space-y-3 mb-4">
                  {/* Check-in / Check-out */}
                  <div className="grid grid-cols-2 border border-gray-300 rounded-lg overflow-hidden">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="h-14 justify-start text-left font-normal border-r"
                        >
                          <div>
                            <div className="text-xs font-semibold text-gray-900">CHECK-IN</div>
                            <div className="text-sm text-gray-500">
                              {checkIn ? format(checkIn, "MM/dd/yyyy") : "Add date"}
                            </div>
                          </div>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={checkIn}
                          onSelect={setCheckIn}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="h-14 justify-start text-left font-normal"
                        >
                          <div>
                            <div className="text-xs font-semibold text-gray-900">CHECK-OUT</div>
                            <div className="text-sm text-gray-500">
                              {checkOut ? format(checkOut, "MM/dd/yyyy") : "Add date"}
                            </div>
                          </div>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={checkOut}
                          onSelect={setCheckOut}
                          disabled={(date) => date < new Date() || (checkIn && date <= checkIn)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Guests */}
                  <div className="border border-gray-300 rounded-lg p-4">
                    <div className="text-xs font-semibold text-gray-900 mb-1">GUESTS</div>
                    <select 
                      value={guests} 
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="text-sm text-gray-500 bg-transparent border-none outline-none w-full"
                    >
                      {Array.from({ length: property.guests }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>
                          {num} guest{num > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Button 
                  onClick={handleBooking}
                  disabled={!canBook}
                  className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white py-3 font-semibold disabled:opacity-50"
                >
                  {canBook ? 'Reserve' : 'Check availability'}
                </Button>

                <p className="text-center text-sm text-gray-500 mt-3">
                  You won't be charged yet
                </p>

                {canBook && (
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>${property.price} x {Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))} nights</span>
                      <span>${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service fee</span>
                      <span>$0</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-semibold">
                      <span>Total</span>
                      <span>${calculateTotal()}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;