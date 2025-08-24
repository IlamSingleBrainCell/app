import React, { useState } from 'react';
import { Button } from './ui/button';
import { 
  Home, 
  Waves, 
  TreePine, 
  TrendingUp, 
  Waves as Pool, 
  Mountain, 
  Zap, 
  Crown, 
  Trees,
  Palette,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const categoryIcons = {
  popular: Home,
  beachfront: Waves,
  cabins: TreePine,
  trending: TrendingUp,
  pools: Pool,
  views: Mountain,
  omg: Zap,
  luxe: Crown,
  treehouses: Trees,
  design: Palette
};

const CategoryFilter = ({ categories, onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('popular');

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide py-4">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 rounded-full flex-shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <div className="flex space-x-8 flex-nowrap">
            {categories.map((category) => {
              const IconComponent = categoryIcons[category.id] || Home;
              const isActive = activeCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`flex flex-col items-center space-y-2 pb-3 px-4 min-w-0 flex-shrink-0 transition-all duration-200 ${
                    isActive 
                      ? 'border-b-2 border-gray-900 text-gray-900' 
                      : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-gray-300'
                  }`}
                >
                  <IconComponent className="w-6 h-6" />
                  <span className="text-xs font-medium whitespace-nowrap">
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="p-2 rounded-full flex-shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;