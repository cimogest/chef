import React from 'react';
import { MapPin, Store, ShoppingCart, Bike } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import { popularRestaurants } from '../data/mockData';

const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1740" alt="Plat savoureux" className="w-full h-full object-cover" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Le goût de la vitesse, livré chez vous.
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Les meilleurs restaurants de votre ville, à portée de clic.
          </p>
          <div className="mt-8 max-w-xl mx-auto">
            <form className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Entrez votre adresse de livraison"
                  className="w-full h-14 pl-10 pr-4 rounded-md text-gray-900 shadow-lg focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white font-bold h-14 px-8 rounded-md shadow-lg transition-colors duration-300"
              >
                Trouver
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Comment ça marche ?</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-5 rounded-full">
                <Store className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">Choisissez votre restaurant</h3>
              <p className="mt-2 text-base text-gray-500">Parcourez des centaines de menus.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-5 rounded-full">
                <ShoppingCart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">Passez votre commande</h3>
              <p className="mt-2 text-base text-gray-500">Ajoutez vos plats préférés au panier.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-5 rounded-full">
                <Bike className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">Faites-vous livrer</h3>
              <p className="mt-2 text-base text-gray-500">Suivez votre repas jusqu'à votre porte.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Restaurants Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-12">Restaurants populaires</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
