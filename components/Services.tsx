import Image from 'next/image';
import { Smile, Shield, Sparkles, Stethoscope, Baby, Users } from 'lucide-react';

const services = [
  {
    icon: Smile,
    title: 'General Dentistry',
    description: 'Comprehensive dental care including check-ups, cleanings, and preventive treatments.',
    image: '/images/2.jpg'
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Teeth whitening, veneers, and smile makeovers to enhance your confidence.',
    image: '/images/3.jpg'
  },
  {
    icon: Shield,
    title: 'Restorative Care',
    description: 'Fillings, crowns, bridges, and implants to restore your dental health.',
    image: '/images/4.jpg'
  },
  {
    icon: Stethoscope,
    title: 'Root Canal Treatment',
    description: 'Pain-free root canal therapy using modern techniques and technology.',
    image: '/images/5.jpg'
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description: 'Gentle, specialized care for children in a friendly environment.',
    image: '/images/6.jpg'
  },
  {
    icon: Users,
    title: 'Family Care',
    description: 'Comprehensive dental solutions for patients of all ages.',
    image: '/images/1.jpg'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care tailored to your family's needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-primary-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
