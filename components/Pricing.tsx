import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Basic Check-up',
    price: '₹500',
    description: 'Essential dental examination',
    features: [
      'Comprehensive oral examination',
      'Dental X-rays',
      'Consultation with dentist',
      'Treatment plan discussion'
    ]
  },
  {
    name: 'Cleaning & Prevention',
    price: '₹1,500',
    description: 'Keep your teeth healthy',
    features: [
      'Professional teeth cleaning',
      'Fluoride treatment',
      'Oral hygiene instructions',
      'Plaque and tartar removal',
      'Polishing'
    ],
    popular: true
  },
  {
    name: 'Cosmetic Treatment',
    price: '₹5,000+',
    description: 'Enhance your smile',
    features: [
      'Teeth whitening',
      'Veneers consultation',
      'Smile design',
      'Before/after analysis',
      'Custom treatment plan'
    ]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quality dental care at affordable prices
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-lg p-8 ${
                plan.popular ? 'ring-4 ring-primary-500 transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-primary-600 text-white text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary-600">{plan.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition">
                Book Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            * Prices may vary based on specific treatment requirements. Contact us for a detailed quote.
          </p>
        </div>
      </div>
    </section>
  );
}
