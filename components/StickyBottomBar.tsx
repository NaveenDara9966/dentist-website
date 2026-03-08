'use client';

import { Phone } from 'lucide-react';

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-primary-600 text-white py-4 px-4 shadow-lg z-50 animate-slide-up">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <Phone size={24} className="animate-pulse" />
        <a
          href="tel:9404892075"
          className="text-lg md:text-xl font-semibold hover:text-primary-100 transition"
        >
          Call to make an appointment: 9404892075
        </a>
      </div>
    </div>
  );
}
