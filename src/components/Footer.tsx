import { IceCream, Facebook, Instagram, Twitter, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#5C3D2E] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #A0E7E5 100%)' }}>
                <IceCream className="w-6 h-6 text-white" />
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '700' }}>
                Yum-Cream
              </span>
            </div>
            <p className="text-white/80 mb-4">
              Spreading happiness one scoop at a time since day one.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontWeight: '600' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#flavors" className="text-white/80 hover:text-white transition-colors">Our Flavors</a></li>
              <li><a href="#menu" className="text-white/80 hover:text-white transition-colors">Full Menu</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontWeight: '600' }}>
              Customer Care
            </h4>
            <ul className="space-y-2">
              <li><a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Catering</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Party Packages</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontWeight: '600' }}>
              Hours
            </h4>
            <ul className="space-y-2 text-white/80">
              <li>Monday - Thursday</li>
              <li>11:00 AM - 9:00 PM</li>
              <li className="mt-3">Friday - Sunday</li>
              <li>11:00 AM - 11:00 PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2025 Yum-Cream. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-white/80">
              <span>Made with Love & Sprinkles!</span>
              <Heart className="w-4 h-4 fill-[#FFB6B9] text-[#FFB6B9]" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
