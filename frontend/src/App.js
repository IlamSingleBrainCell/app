import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "./components/ui/toaster";
import { useToast } from "./hooks/use-toast";

// Components
import Header from "./components/Header";
import SearchModal from "./components/SearchModal";
import CategoryFilter from "./components/CategoryFilter";
import PropertyGrid from "./components/PropertyGrid";
import PropertyDetail from "./components/PropertyDetail";
import AuthModal from "./components/AuthModal";
import BookingModal from "./components/BookingModal";

// Mock Data
import { mockProperties, mockCategories } from "./data/mockData";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  // State management
  const [properties, setProperties] = useState(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [categories] = useState(mockCategories);
  const [selectedCategory, setSelectedCategory] = useState('popular');
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'property'
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [user, setUser] = useState(null);
  const { toast } = useToast();

  // Backend API test
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  // Filter properties by category
  useEffect(() => {
    if (selectedCategory === 'popular') {
      setFilteredProperties(properties);
    } else {
      // Mock filtering logic - in real app this would filter by actual categories
      const filtered = properties.filter(property => {
        switch(selectedCategory) {
          case 'beachfront':
            return property.type === 'Beach House' || property.amenities.includes('Beach access');
          case 'cabins':
            return property.type === 'Cabin';
          case 'pools':
            return property.amenities.includes('Pool');
          case 'luxe':
            return property.price > 300;
          case 'views':
            return property.amenities.some(amenity => amenity.includes('view'));
          default:
            return true;
        }
      });
      setFilteredProperties(filtered);
    }
  }, [selectedCategory, properties]);

  // Event handlers
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handlePropertyClick = (propertyId) => {
    setSelectedPropertyId(propertyId);
    setCurrentView('property');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedPropertyId(null);
  };

  const handleSearch = (searchData) => {
    console.log('Search data:', searchData);
    // Mock search - filter by destination if provided
    if (searchData.destination) {
      const filtered = properties.filter(property => 
        property.location.toLowerCase().includes(searchData.destination.toLowerCase()) ||
        property.title.toLowerCase().includes(searchData.destination.toLowerCase())
      );
      setFilteredProperties(filtered);
    }
    
    toast({
      title: "Search completed",
      description: `Found ${filteredProperties.length} properties`,
    });
  };

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    toast({
      title: "Welcome!",
      description: `Successfully signed ${authMode === 'signup' ? 'up' : 'in'} as ${userData.firstName}`,
    });
  };

  const handleBooking = (bookingData) => {
    setBookingData(bookingData);
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = (confirmedBooking) => {
    console.log('Booking confirmed:', confirmedBooking);
    toast({
      title: "Booking confirmed!",
      description: `Your stay at ${confirmedBooking.property.title} has been booked.`,
    });
    setIsBookingModalOpen(false);
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onSearchClick={() => setIsSearchModalOpen(true)}
        onAuthClick={handleAuthClick}
        user={user}
      />
      
      {currentView === 'home' && (
        <>
          <CategoryFilter 
            categories={categories}
            onCategoryChange={handleCategoryChange}
          />
          
          <PropertyGrid 
            properties={filteredProperties}
            onPropertyClick={handlePropertyClick}
          />
        </>
      )}

      {currentView === 'property' && (
        <PropertyDetail 
          propertyId={selectedPropertyId}
          properties={properties}
          onBack={handleBackToHome}
          onBooking={handleBooking}
        />
      )}

      <SearchModal 
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSearch={handleSearch}
      />

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
        onAuthSuccess={handleAuthSuccess}
      />

      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        bookingData={bookingData}
        onConfirmBooking={handleConfirmBooking}
      />

      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;