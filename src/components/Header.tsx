import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
              <UtensilsCrossed className="h-7 w-7" />
              <span>RestoRapide</span>
            </Link>
          </div>

          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/restaurants" className="text-gray-600 hover:text-primary transition-colors duration-200 font-medium">
              Restaurants
            </Link>
            <Link to="/offres" className="text-gray-600 hover:text-primary transition-colors duration-200 font-medium">
              Offres
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-2">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">
              Connexion
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-secondary rounded-md hover:bg-opacity-90 transition-colors">
              S'inscrire
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/restaurants" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">
              Restaurants
            </Link>
            <Link to="/offres" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">
              Offres
            </Link>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-5 space-x-2">
               <Link to="/login" className="w-full text-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">
                Connexion
              </Link>
              <Link to="/register" className="w-full text-center px-4 py-2 text-sm font-medium text-white bg-secondary rounded-md hover:bg-opacity-90 transition-colors">
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
