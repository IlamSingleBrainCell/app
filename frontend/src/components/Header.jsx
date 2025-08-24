import React, { useState } from 'react';
import { Search, Menu, User, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Header = ({ onSearchClick, onAuthClick }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-2xl font-bold text-[#FF385C] cursor-pointer">
            airbnb
          </div>
        </div>

        {/* Navigation - Desktop */}
        <div className="hidden md:flex items-center space-x-8">
          <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
            Homes
          </button>
          <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
            Experiences
          </button>
          <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
            Services
          </button>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex items-center">
          <div 
            onClick={onSearchClick}
            className="flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all cursor-pointer bg-white"
          >
            <span className="text-sm text-gray-700 px-3 border-r border-gray-300">
              Anywhere
            </span>
            <span className="text-sm text-gray-700 px-3 border-r border-gray-300">
              Any week
            </span>
            <span className="text-sm text-gray-500 px-3">
              Add guests
            </span>
            <div className="ml-2 bg-[#FF385C] rounded-full p-2">
              <Search className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors hidden md:block">
            Airbnb your home
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Globe className="w-4 h-4 text-gray-700" />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className="flex items-center space-x-2 rounded-full border-gray-300 px-3 py-2 hover:shadow-md transition-all"
              >
                <Menu className="w-4 h-4" />
                <Avatar className="w-6 h-6">
                  <AvatarImage src={isLoggedIn ? "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face" : ""} />
                  <AvatarFallback>
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {!isLoggedIn ? (
                <>
                  <DropdownMenuItem onClick={() => onAuthClick('signup')} className="font-medium">
                    Sign up
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onAuthClick('login')}>
                    Log in
                  </DropdownMenuItem>
                  <div className="border-t my-1"></div>
                  <DropdownMenuItem>
                    Airbnb your home
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Host an experience
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Help Center
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem>
                    Messages
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Trips
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Wishlists
                  </DropdownMenuItem>
                  <div className="border-t my-1"></div>
                  <DropdownMenuItem>
                    Manage listings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Account
                  </DropdownMenuItem>
                  <div className="border-t my-1"></div>
                  <DropdownMenuItem onClick={() => setIsLoggedIn(false)}>
                    Log out
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Search Button */}
        <div className="lg:hidden">
          <Button 
            onClick={onSearchClick}
            variant="ghost" 
            size="sm" 
            className="p-2"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;