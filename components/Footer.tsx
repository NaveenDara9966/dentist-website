import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Family Dentist</h3>
            <p className="text-primary-200">
              Providing quality dental care for your entire family with compassion and expertise.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-primary-200 hover:text-white transition">Home</a>
              </li>
              <li>
                <a href="#services" className="text-primary-200 hover:text-white transition">Services</a>
              </li>
              <li>
                <a href="#pricing" className="text-primary-200 hover:text-white transition">Pricing</a>
              </li>
              <li>
                <a href="#testimonials" className="text-primary-200 hover:text-white transition">Testimonials</a>
              </li>
              <li>
                <a href="#contact" className="text-primary-200 hover:text-white transition">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <a href="tel:9404892075" className="text-primary-200 hover:text-white transition">
                  9404892075
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:info@familydentist.com" className="text-primary-200 hover:text-white transition">
                  info@familydentist.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-primary-200">Subhramanyam Garu, Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-800 p-3 rounded-full hover:bg-primary-700 transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-800 p-3 rounded-full hover:bg-primary-700 transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-800 p-3 rounded-full hover:bg-primary-700 transition"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 text-center text-primary-200">
          <p>&copy; {currentYear} Family Dentist. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
