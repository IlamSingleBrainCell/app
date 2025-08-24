import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon, MapPin, Users, Search } from 'lucide-react';
import { format } from 'date-fns';

const SearchModal = ({ isOpen, onClose, onSearch }) => {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: null,
    checkOut: null,
    guests: {
      adults: 1,
      children: 0,
      infants: 0
    }
  });

  const handleSearch = () => {
    onSearch(searchData);
    onClose();
  };

  const incrementGuests = (type) => {
    setSearchData(prev => ({
      ...prev,
      guests: {
        ...prev.guests,
        [type]: prev.guests[type] + 1
      }
    }));
  };

  const decrementGuests = (type) => {
    setSearchData(prev => ({
      ...prev,
      guests: {
        ...prev.guests,
        [type]: Math.max(0, prev.guests[type] - 1)
      }
    }));
  };

  const totalGuests = searchData.guests.adults + searchData.guests.children + searchData.guests.infants;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold mb-6">Search for places</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Destination */}
          <div className="space-y-2">
            <Label className="text-lg font-medium">Where</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search destinations"
                value={searchData.destination}
                onChange={(e) => setSearchData(prev => ({ ...prev, destination: e.target.value }))}
                className="pl-10 h-12 text-base"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-lg font-medium">Check in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {searchData.checkIn ? format(searchData.checkIn, "MMM dd, yyyy") : "Add date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={searchData.checkIn}
                    onSelect={(date) => setSearchData(prev => ({ ...prev, checkIn: date }))}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-lg font-medium">Check out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {searchData.checkOut ? format(searchData.checkOut, "MMM dd, yyyy") : "Add date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={searchData.checkOut}
                    onSelect={(date) => setSearchData(prev => ({ ...prev, checkOut: date }))}
                    disabled={(date) => date < new Date() || (searchData.checkIn && date <= searchData.checkIn)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <Label className="text-lg font-medium">Who</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-12 justify-start text-left font-normal"
                >
                  <Users className="mr-2 h-4 w-4" />
                  {totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : "Add guests"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="start">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Adults</div>
                      <div className="text-sm text-gray-500">Ages 13 or above</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => decrementGuests('adults')}
                        disabled={searchData.guests.adults <= 1}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{searchData.guests.adults}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => incrementGuests('adults')}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Children</div>
                      <div className="text-sm text-gray-500">Ages 2–12</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => decrementGuests('children')}
                        disabled={searchData.guests.children <= 0}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{searchData.guests.children}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => incrementGuests('children')}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Infants</div>
                      <div className="text-sm text-gray-500">Under 2</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => decrementGuests('infants')}
                        disabled={searchData.guests.infants <= 0}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{searchData.guests.infants}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 rounded-full p-0"
                        onClick={() => incrementGuests('infants')}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Search Button */}
          <div className="flex justify-end pt-4">
            <Button 
              onClick={handleSearch}
              className="bg-[#FF385C] hover:bg-[#E31C5F] text-white px-8 py-3 rounded-lg font-medium flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchModal;