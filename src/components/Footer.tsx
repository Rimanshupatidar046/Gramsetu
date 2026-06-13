import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-green text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-green rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                Gram<span className="text-primary-green">Setu</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Democratizing access to high-quality rural services through 
              intelligent sharing and local community grouping.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Facebook, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary-green hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xl mb-8">Platform</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary-green transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Browse Services</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Village Rankings</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">AI Grouping Tech</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Success Stories</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-xl mb-8">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary-green transition-colors">Become a Provider</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Safety Guidelines</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-xl mb-8">Contact Us</h4>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin className="text-primary-green shrink-0" size={20} />
                <span>123 Agri-Tech Center, <br />Hitech City, Hyderabad, 500081</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-primary-green shrink-0" size={20} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-primary-green shrink-0" size={20} />
                <span>hello@gramsetu.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-sm">© 2026 GramSetu Rural Tech Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            <a href="#" className="hover:text-white transition-colors">Legal Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
