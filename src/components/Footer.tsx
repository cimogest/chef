import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, UtensilsCrossed } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
              <UtensilsCrossed className="h-7 w-7" />
              <span>RestoRapide</span>
            </Link>
            <p className="text-gray-500 text-sm">
              Le goût de la vitesse, livré chez vous.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-800 tracking-wider uppercase">Découvrir</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Restaurants</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Offres spéciales</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Devenir partenaire</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 tracking-wider uppercase">Légal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Conditions Générales</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Politique de confidentialité</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Mentions légales</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 tracking-wider uppercase">Aide</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">Nous contacter</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-primary">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} RestoRapide. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
