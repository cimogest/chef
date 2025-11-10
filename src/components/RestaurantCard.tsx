import React from 'react';
import { Star, Clock } from 'lucide-react';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 ease-in-out">
      <img className="w-full h-40 object-cover" src={restaurant.imageUrl} alt={restaurant.name} />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{restaurant.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{restaurant.cuisine}</p>
        <div className="flex justify-between items-center mt-4 text-sm">
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="font-semibold text-gray-700">{restaurant.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Clock size={16} />
            <span>{restaurant.deliveryTime} min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
