'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    image: '/images/reviews/1.jpg',
    rating: 5,
    text: 'Excellent service! The staff is very professional and caring. My family has been coming here for years.'
  },
  {
    name: 'Priya Sharma',
    image: '/images/reviews/2.jpg',
    rating: 5,
    text: 'Best dentist in the area! They made my dental treatment completely painless and comfortable.'
  },
  {
    name: 'Amit Patel',
    image: '/images/reviews/3.jpg',
    rating: 5,
    text: 'Highly recommend! The clinic is clean, modern, and the team is incredibly skilled and friendly.'
  },
  {
    name: 'Lakshmi Reddy',
    image: '/images/reviews/4.jpg',
    rating: 5,
    text: 'Amazing experience! They took great care of my children and made them feel comfortable throughout.'
  },
  {
    name: 'Suresh Rao',
    image: '/images/reviews/5.jpg',
    rating: 5,
    text: 'Professional and affordable dental care. I am very satisfied with the cosmetic treatment I received.'
  },
  {
    name: 'Anjali Singh',
    image: '/images/reviews/6.jpg',
    rating: 5,
    text: 'Outstanding service! The dentist explained everything clearly and the results exceeded my expectations.'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from our valued patients
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-50 to-white rounded-lg shadow-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="object-cover rounded-full border-4 border-primary-200"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={24} />
                  ))}
                </div>
                <p className="text-xl text-gray-700 mb-6 italic">
                  "{testimonials[currentIndex].text}"
                </p>
                <p className="text-lg font-bold text-primary-700">
                  {testimonials[currentIndex].name}
                </p>
              </div>
            </div>

            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prev}
                className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition ${
                      index === currentIndex ? 'bg-primary-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
