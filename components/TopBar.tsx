'use client';

import { Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-primary-700 text-white py-2 px-4 text-sm">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <a href="tel:9404892075" className="flex items-center gap-2 hover:text-primary-200 transition">
            <Phone size={16} />
            <span>9404892075</span>
          </a>
          <div className="hidden md:flex items-center gap-2">
            <MapPin size={16} />
            <span>Subhramanyam Garu, Andhra Pradesh, India</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-200 transition">
            <Facebook size={18} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-200 transition">
            <Instagram size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-200 transition">
            <Twitter size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
